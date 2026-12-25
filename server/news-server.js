import 'dotenv/config';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT || 3001);
const API_KEY = process.env.WORLDNEWS_API_KEY;

const CACHE_DURATION = 12 * 60 * 60 * 1000;
const REQUEST_INTERVAL = 1200;
const FAILURE_COOLDOWN = 30 * 1000;
const ARTICLES_PER_CATEGORY = 30;
const MAX_ARCHIVE_AGE = 90 * 24 * 60 * 60 * 1000;

const ARCHIVE_FILE =
  process.env.NEWS_ARCHIVE_FILE ||
  path.join(process.cwd(), 'data', 'news-archive.json');

const categories = [
  'technology',
  'health',
  'entertainment',
  'international',
  'education',
];

const queries = {
  technology:
    'technology OR software OR cybersecurity OR "artificial intelligence"',

  health:
    'health OR medicine OR healthcare OR hospital OR medical OR doctor',

  entertainment:
    '"K-pop" OR "K-drama" OR "Korean actor" OR "Korean idol"',

  international:
    'UN OR NATO OR diplomacy OR summit OR treaty OR "European Union"',

  education:
    'university OR scholarship OR "education policy" OR school OR students',
};

const cache = Object.fromEntries(
  categories.map(category => [
    category,
    {
      articles: [],
      updatedAt: 0,
    },
  ])
);

const inFlight = new Map();
const cooldowns = new Map();

let archive = new Map();
let archiveWriteQueue = Promise.resolve();
let requestQueue = Promise.resolve();
let nextRequestAt = 0;

/* =========================================
   HTTP RESPONSE
========================================= */

function sendJson(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
  });

  response.end(JSON.stringify(data));
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* =========================================
   ARTICLE IDENTIFICATION
========================================= */

function articleKey(article) {
  if (article.url) {
    return article.url.trim().replace(/\/+$/, '');
  }

  if (article.id) {
    return String(article.id);
  }

  return `${article.title}|${article.publishedAt}`;
}

function getSource(article) {
  if (article.author) {
    return article.author;
  }

  try {
    return new URL(article.url)
      .hostname
      .replace(/^www\./, '');
  } catch {
    return 'World News API';
  }
}

/* =========================================
   ARTICLE NORMALIZATION
========================================= */

function normalizeArticle(article, category) {
  const content =
    article.text ||
    article.content ||
    '';

  const description =
    article.summary ||
    article.description ||
    content.slice(0, 260);

  return {
    id: article.id || '',
    title: article.title || '',
    description,
    content,
    text: content,
    image: article.image || '',
    url: article.url || '',
    publishedAt:
      article.publish_date ||
      article.publishedAt ||
      '',
    source: getSource(article),
    category,
    originalCategory: article.category || '',
    language: article.language || 'en',
    sourceCountry: article.source_country || '',
    fetchedAt: new Date().toISOString(),
  };
}

/* =========================================
   ARCHIVE LOADING
========================================= */

async function loadArchive() {
  try {
    const raw = await fs.readFile(
      ARCHIVE_FILE,
      'utf8'
    );

    const saved = JSON.parse(raw);

    for (const article of saved.articles || []) {
      const key = articleKey(article);

      if (key) {
        archive.set(key, article);
      }
    }

    // Restore refresh timestamps from the saved archive.
    for (const category of categories) {
      let timestamp =
        Number(saved.categoryUpdatedAt?.[category]) || 0;

      // Support older archive files without refresh metadata.
      if (!timestamp) {
        const categoryArticles = [...archive.values()]
          .filter(article => article.category === category);

        const latestFetch = categoryArticles
          .map(article => Date.parse(article.fetchedAt || ''))
          .filter(Number.isFinite)
          .sort((a, b) => b - a)[0];

        timestamp = latestFetch || 0;
      }

      cache[category].updatedAt = timestamp;
    }

    console.log(`Archive loaded: ${archive.size} articles.`);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log(
        'No previous archive found. A new one will be created.'
      );
    } else {
      console.error(
        'Archive loading failed:',
        error.message
      );
    }
  }

  // Restore articles into their respective category caches.
  for (const category of categories) {
    cache[category].articles = [...archive.values()]
      .filter(article => article.category === category)
      .sort((a, b) =>
        new Date(b.publishedAt || 0) -
        new Date(a.publishedAt || 0)
      );
  }

  console.log(
    `Archive restored for ${categories.length} categories.`
  );
}

/* =========================================
   ARCHIVE SAVING
========================================= */

function saveArchive() {
  archiveWriteQueue = archiveWriteQueue
    .then(async () => {
      const directory = path.dirname(ARCHIVE_FILE);

      await fs.mkdir(directory, {
        recursive: true,
      });

      const temporaryFile = `${ARCHIVE_FILE}.tmp`;

      const categoryUpdatedAt = Object.fromEntries(
        categories.map(category => [
          category,
          cache[category].updatedAt,
        ])
      );

      const data = {
        version: 2,
        updatedAt: new Date().toISOString(),
        totalArticles: archive.size,
        categoryUpdatedAt,
        articles: [...archive.values()],
      };

      await fs.writeFile(
        temporaryFile,
        JSON.stringify(data),
        'utf8'
      );

      await fs.rename(
        temporaryFile,
        ARCHIVE_FILE
      );

      console.log(
        `Archive saved: ${archive.size} articles.`
      );
    })
    .catch(error => {
      console.error(
        'Archive save failed:',
        error.message
      );
    });

  return archiveWriteQueue;
}

/* =========================================
   ARTICLE MERGING AND DEDUPLICATION
========================================= */

async function mergeArticles(category, incomingArticles) {
  let added = 0;
  let updated = 0;

  for (const incoming of incomingArticles) {
    const key = articleKey(incoming);

    if (!key) continue;

    const previous = archive.get(key);

    if (previous) {
      archive.set(key, {
        ...previous,
        ...incoming,

        content:
          incoming.content ||
          previous.content ||
          '',

        text:
          incoming.text ||
          previous.text ||
          '',

        image:
          incoming.image ||
          previous.image ||
          '',

        description:
          incoming.description ||
          previous.description ||
          '',
      });

      updated++;
    } else {
      archive.set(key, incoming);
      added++;
    }
  }

  // Remove articles older than the archive retention period.
  const retentionLimit = Date.now() - MAX_ARCHIVE_AGE;

  for (const [key, article] of archive.entries()) {
    const published = Date.parse(article.publishedAt || '');

    if (
      Number.isFinite(published) &&
      published < retentionLimit
    ) {
      archive.delete(key);
    }
  }

  const categoryArticles = [...archive.values()]
    .filter(article => article.category === category)
    .sort((a, b) =>
      new Date(b.publishedAt || 0) -
      new Date(a.publishedAt || 0)
    );

  cache[category] = {
    articles: categoryArticles,
    updatedAt: Date.now(),
  };

  console.log(
    `${category}: ${incomingArticles.length} received, ` +
    `${added} new, ${updated} updated. ` +
    `Archive: ${archive.size}.`
  );

  await saveArchive();
}

/* =========================================
   GLOBAL API REQUEST QUEUE
========================================= */

function scheduleRequest(task) {
  const scheduled = requestQueue.then(async () => {
    const waitTime = Math.max(
      0,
      nextRequestAt - Date.now()
    );

    if (waitTime > 0) {
      await delay(waitTime);
    }

    nextRequestAt = Date.now() + REQUEST_INTERVAL;

    return task();
  });

  requestQueue = scheduled.catch(() => {});

  return scheduled;
}

/* =========================================
   WORLD NEWS API
========================================= */

async function fetchNews(category) {
  if (!API_KEY) {
    throw new Error(
      'WORLDNEWS_API_KEY is missing.'
    );
  }

  const params = new URLSearchParams({
    text: queries[category],
    'text-match-indexes': 'title',
    language: 'en',
    number: String(ARTICLES_PER_CATEGORY),
    sort: 'publish-time',
    'sort-direction': 'DESC',
  });

  if (category === 'technology') {
    params.set('categories', 'technology');
  }

  const apiUrl =
    `https://api.worldnewsapi.com/search-news?${params}`;

  const response = await fetch(apiUrl, {
    headers: {
      'x-api-key': API_KEY,
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(20000),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(
      'World News API returned invalid JSON.'
    );
  }

  if (!response.ok) {
    const error = new Error(
      data.message ||
      data.error ||
      data.errors?.join(', ') ||
      `World News API returned ${response.status}`
    );

    error.status = response.status;

    throw error;
  }

  if (!Array.isArray(data.news)) {
    throw new Error(
      'World News API response did not contain a news array.'
    );
  }

  return data.news
    .map(article => normalizeArticle(article, category))
    .filter(article => article.title && article.url);
}

/* =========================================
   CATEGORY NEWS RETRIEVAL
========================================= */

async function getNews(category, forceRefresh = false) {
  const cached = cache[category];
  const now = Date.now();

  // Use the saved archive when it is still fresh.
  if (
    !forceRefresh &&
    cached.articles.length > 0 &&
    cached.updatedAt > 0 &&
    now - cached.updatedAt < CACHE_DURATION
  ) {
    return {
      category,
      articles: cached.articles,
      updatedAt: new Date(
        cached.updatedAt
      ).toISOString(),
      cached: true,
      archiveSize: cached.articles.length,
    };
  }

  // Prevent duplicate simultaneous requests.
  if (inFlight.has(category)) {
    return inFlight.get(category);
  }

  const cooldownUntil =
    cooldowns.get(category) || 0;

  if (now < cooldownUntil) {
    return {
      category,
      articles: cached.articles,
      updatedAt: cached.updatedAt
        ? new Date(cached.updatedAt).toISOString()
        : null,
      cached: true,
      warning: 'API cooldown active. Showing archived articles.',
    };
  }

  const request = (async () => {
    try {
      const freshArticles = await scheduleRequest(
        () => fetchNews(category)
      );

      await mergeArticles(
        category,
        freshArticles
      );

      cooldowns.delete(category);

      return {
        category,
        articles: cache[category].articles,
        updatedAt: new Date(
          cache[category].updatedAt
        ).toISOString(),
        cached: false,
        received: freshArticles.length,
        archiveSize: cache[category].articles.length,
      };
    } catch (error) {
      cooldowns.set(
        category,
        Date.now() + (
          error.status === 429
            ? 60 * 1000
            : FAILURE_COOLDOWN
        )
      );

      console.error(
        `${category} feed error:`,
        error.message
      );

      if (cached.articles.length > 0) {
        return {
          category,
          articles: cached.articles,
          updatedAt: cached.updatedAt
            ? new Date(cached.updatedAt).toISOString()
            : null,
          cached: true,
          warning: error.message,
        };
      }

      throw error;
    }
  })();

  inFlight.set(category, request);

  try {
    return await request;
  } finally {
    inFlight.delete(category);
  }
}

/* =========================================
   FICTIONAL ACADEMIC PRESENTATION STORY
========================================= */

const presentationStory = {
  id: 'newsgrid-park-hyung-sik-presentation',

  title:
    'Park Hyung-sik’s Agency Dispute Escalates: Former Agency P&Studio Reportedly Demands $2 Million as Actor Seeks Legal Freedom to Join RÊVE',

  description:
    'Academic presentation scenario concerning a fictional agency dispute involving Park Hyung-sik.',

  content:
    'ACADEMIC PRESENTATION · FICTIONAL SCENARIO. ' +
    'Search terms: Park Hyung-sik, Hyung-sik, P&Studio, RÊVE, ' +
    'agency dispute, legal representation, Korean entertainment.',

  image:
    '/images/news/park-hyung-sik-main.jpg',

  url:
    '/story/park-hyung-sik-agency-dispute',

  publishedAt: '',

  source:
    'NEWSGRID Academic Presentation',

  category:
    'entertainment',

  isPresentation: true,

  searchKeywords: [
    'park hyung sik',
    'park hyung-sik',
    'hyung sik',
    'reve',
    'rêve',
    'p&studio',
    'agency dispute',
    'legal representation',
    'korean entertainment',
  ],
};

/* =========================================
   LOCAL ARCHIVE SEARCH
========================================= */

function tokenize(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9&]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 1);
}

function scoreArticle(article, query) {
  const terms = tokenize(query);

  if (!terms.length) {
    return 0;
  }

  const normalizedQuery = query
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');

  const title = (article.title || '').toLowerCase();
  const description =
    (article.description || '').toLowerCase();

  const content =
    (article.content || article.text || '').toLowerCase();

  const keywords =
    (article.searchKeywords || []).join(' ').toLowerCase();

  const combined =
    `${title} ${description} ${content} ${keywords}`;

  let score = 0;

  if (title.includes(normalizedQuery)) {
    score += 30;
  }

  if (description.includes(normalizedQuery)) {
    score += 12;
  }

  if (keywords.includes(normalizedQuery)) {
    score += 35;
  }

  for (const term of terms) {
    if (title.includes(term)) score += 10;
    if (description.includes(term)) score += 4;
    if (keywords.includes(term)) score += 12;
    if (content.includes(term)) score += 1;
  }

  const matchedTerms = terms.filter(
    term => combined.includes(term)
  );

  if (matchedTerms.length === terms.length) {
    score += 15;
  }

  if (matchedTerms.length === 0) {
    return 0;
  }

  return score;
}

function searchArchive(query) {
  const cleanQuery = query.trim().slice(0, 100);

  if (!cleanQuery) {
    return {
      query: cleanQuery,
      total: 0,
      exact: [],
      related: [],
      message: 'Enter a search term.',
    };
  }

  const searchable = [
    ...archive.values(),
    presentationStory,
  ];

  const scored = searchable
    .map(article => ({
      article,
      score: scoreArticle(article, cleanQuery),
    }))
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score);

  const exact = scored
    .filter(item => item.score >= 30)
    .map(item => ({
      ...item.article,
      searchScore: item.score,
    }));

  const related = scored
    .filter(item => item.score < 30)
    .map(item => ({
      ...item.article,
      searchScore: item.score,
    }));

  return {
    query: cleanQuery,
    total: scored.length,
    exact,
    related,
    message: scored.length
      ? ''
      : 'No stories found on NEWSGRID.',
  };
}

/* =========================================
   HTTP SERVER
========================================= */

const server = http.createServer(
  async (request, response) => {
    const url = new URL(
      request.url,
      `http://localhost:${PORT}`
    );

    // Serve the built React application from this same Render web service.
    // API routes remain handled below; other paths fall back to index.html for React Router.
    if (request.method === 'GET' && !url.pathname.startsWith('/api/')) {
      const buildDirectory = path.join(process.cwd(), 'build');
      const mimeTypes = {
        '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
        '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
        '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
        '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
      };
      let requestedPath;
      try {
        requestedPath = decodeURIComponent(url.pathname);
      } catch {
        return sendJson(response, 400, { error: 'Invalid URL path.' });
      }
      const relativePath = requestedPath.startsWith('/') ? requestedPath.slice(1) : requestedPath;
      const candidate = path.resolve(buildDirectory, relativePath);
      let filePath = candidate.startsWith(buildDirectory + path.sep) ? candidate : path.join(buildDirectory, 'index.html');
      try {
        const file = await fs.readFile(filePath);
        response.writeHead(200, {
          'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
          'Cache-Control': filePath.endsWith('index.html') ? 'no-cache' : 'public, max-age=31536000, immutable',
        });
        return response.end(file);
      } catch (error) {
        if (error.code === 'ENOENT' && !filePath.endsWith('index.html')) {
          try {
            filePath = path.join(buildDirectory, 'index.html');
            const indexFile = await fs.readFile(filePath);
            response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
            return response.end(indexFile);
          } catch {
            return sendJson(response, 503, { error: 'Frontend build is not available.' });
          }
        }
        return sendJson(response, 503, { error: 'Frontend build is not available.' });
      }
    }
    if (request.method !== 'GET') {
      return sendJson(response, 405, {
        error: 'Method not allowed.',
      });
    }

    /* HEALTH CHECK */

    if (url.pathname === '/api/health-check') {
      return sendJson(response, 200, {
        status: 'NEWSGRID news server is running.',
        configured: Boolean(API_KEY),
        categories,

        archive: {
          totalArticles: archive.size,
          file: ARCHIVE_FILE,
        },

        cache: Object.fromEntries(
          categories.map(category => [
            category,
            {
              articles: cache[category].articles.length,

              updatedAt: cache[category].updatedAt
                ? new Date(
                    cache[category].updatedAt
                  ).toISOString()
                : null,
            },
          ])
        ),
      });
    }

    /* LOCAL SEARCH */

    if (url.pathname === '/api/search') {
      const query = url.searchParams.get('q') || '';

      return sendJson(
        response,
        200,
        searchArchive(query)
      );
    }

    /* CATEGORY FEEDS */

    const match = url.pathname.match(
      /^\/api\/news\/([a-z-]+)$/
    );

    if (!match) {
      return sendJson(response, 404, {
        error: 'Endpoint not found.',
      });
    }

    const category = match[1];

    if (!categories.includes(category)) {
      return sendJson(response, 400, {
        error: 'Unsupported news category.',
        availableCategories: categories,
      });
    }

    const forceRefresh =
      url.searchParams.get('refresh') === '1';

    try {
      const result = await getNews(
        category,
        forceRefresh
      );

      return sendJson(response, 200, result);
    } catch (error) {
      return sendJson(response, 503, {
        error: 'Unable to retrieve news at this time.',
        details: error.message,
        retryAfter: error.status === 429 ? 60 : 30,
      });
    }
  }
);

/* =========================================
   SERVER STARTUP
========================================= */

await loadArchive();

server.listen(PORT, '0.0.0.0', () => {
  console.log(
    `NEWSGRID news server running on port ${PORT}`
  );

  console.log(
    `Archive file: ${ARCHIVE_FILE}`
  );

  if (!API_KEY) {
    console.log(
      'Warning: WORLDNEWS_API_KEY is not configured.'
    );
  } else {
    console.log(
      'World News API key configured.'
    );
  }

  console.log(
    'Available categories:',
    categories.join(', ')
  );

  console.log(
    `Archived articles: ${archive.size}`
  );
});
