
import http from 'node:http';

const PORT = 3001;
const API_KEY = process.env.GNEWS_API_KEY;

const CACHE_DURATION = 12 * 60 * 60 * 1000;
const REQUEST_INTERVAL = 1200;
const FAILURE_COOLDOWN = 30 * 1000;

const cache = {
  technology: { articles: [], updatedAt: 0 },
  health: { articles: [], updatedAt: 0 },
  entertainment: { articles: [], updatedAt: 0 },
  international: { articles: [], updatedAt: 0 },
  education: { articles: [], updatedAt: 0 },
};

const categories = [
  'entertainment',
  'international',
  'technology',
  'health',
  'education',
];

const inFlight = new Map();
const cooldowns = new Map();

let requestQueue = Promise.resolve();
let nextRequestAt = 0;

function sendJson(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });

  response.end(JSON.stringify(data));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/*
  GLOBAL GNEWS REQUEST QUEUE

  Ensures outgoing API requests are spaced apart,
  even when several categories are requested together.
*/

function scheduleGNewsRequest(task) {
  const scheduled = requestQueue.then(async () => {
    const waitTime = Math.max(0, nextRequestAt - Date.now());

    if (waitTime > 0) {
      await delay(waitTime);
    }

    nextRequestAt = Date.now() + REQUEST_INTERVAL;

    return task();
  });

  requestQueue = scheduled.catch(() => {});

  return scheduled;
}

/*
  ARTICLE NORMALIZATION

  Keeps the existing homepage fields and also preserves
  content for the long-form article page when available.
*/

function normalizeArticle(article) {
  return {
    title: article.title || '',
    description: article.description || '',
    content: article.content || '',
    image: article.image || '',
    url: article.url || '',
    publishedAt: article.publishedAt || '',
    source: article.source?.name || 'Unknown source',
  };
}

/*
  CATEGORY REQUEST CONFIGURATION

  International:
  Uses GNews world headlines.

  Education:
  Uses the Search endpoint because Education is not
  a built-in GNews top-headlines category.

  Korean Entertainment:
  Keeps the existing dedicated search query.
*/

async function fetchNews(category) {
  if (!API_KEY) {
    throw new Error('GNEWS_API_KEY is missing from the environment.');
  }

  const params = new URLSearchParams({
    lang: 'en',
    max: '10',
  });

  let endpoint = 'top-headlines';

  if (category === 'entertainment') {
    endpoint = 'search';

    params.set(
      'q',
      '("K-pop" OR "K-drama" OR "Korean entertainment" OR "South Korean actor" OR "Korean music industry")'
    );
  }

  else if (category === 'international') {
    params.set('category', 'world');
  }

  else if (category === 'education') {
    endpoint = 'search';

    params.set(
      'q',
      '("higher education" OR university OR scholarships OR "education policy" OR schools)'
    );

    params.set('sortby', 'publishedAt');
  }

  else {
    params.set('category', category);
  }

  const apiUrl = `https://gnews.io/api/v4/${endpoint}?${params}`;

  const response = await fetch(apiUrl, {
    headers: {
      'X-Api-Key': API_KEY,
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(15000),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error('GNews returned an invalid response.');
  }

  if (!response.ok) {
    const error = new Error(
      data.errors?.join(', ') ||
      data.message ||
      `GNews returned status ${response.status}`
    );

    error.status = response.status;
    throw error;
  }

  if (!Array.isArray(data.articles)) {
    throw new Error('Unexpected response from GNews.');
  }

  return data.articles.map(normalizeArticle);
}

/*
  NEWS RETRIEVAL

  - Uses fresh cache when available.
  - Prevents duplicate requests.
  - Applies cooldown after failures.
  - Returns old articles when the API is unavailable.
*/

async function getNews(category) {
  const cached = cache[category];
  const now = Date.now();

  if (
    cached.articles.length > 0 &&
    now - cached.updatedAt < CACHE_DURATION
  ) {
    return {
      category,
      articles: cached.articles,
      updatedAt: new Date(cached.updatedAt).toISOString(),
      cached: true,
    };
  }

  if (inFlight.has(category)) {
    return inFlight.get(category);
  }

  const cooldownUntil = cooldowns.get(category) || 0;

  if (now < cooldownUntil) {
    if (cached.articles.length > 0) {
      return {
        category,
        articles: cached.articles,
        updatedAt: new Date(cached.updatedAt).toISOString(),
        cached: true,
        warning: 'Using cached news while the API cooldown is active.',
      };
    }

    throw new Error(
      'News API cooldown active. Please try again shortly.'
    );
  }

  const request = (async () => {
    try {
      const articles = await scheduleGNewsRequest(
        () => fetchNews(category)
      );

      const updatedAt = Date.now();

      cache[category] = {
        articles,
        updatedAt,
      };

      cooldowns.delete(category);

      console.log(
        `NEWSGRID ${category}: ${articles.length} articles updated.`
      );

      return {
        category,
        articles,
        updatedAt: new Date(updatedAt).toISOString(),
        cached: false,
      };
    } catch (error) {
      const cooldown = error.status === 429
        ? 60 * 1000
        : FAILURE_COOLDOWN;

      cooldowns.set(category, Date.now() + cooldown);

      console.error(
        `NEWSGRID ${category} feed error:`,
        error.message
      );

      if (cached.articles.length > 0) {
        return {
          category,
          articles: cached.articles,
          updatedAt: new Date(cached.updatedAt).toISOString(),
          cached: true,
          warning: 'Using previously cached news because the API request failed.',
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

/*
  HTTP SERVER
*/

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://localhost:${PORT}`);

  if (request.method !== 'GET') {
    return sendJson(response, 405, {
      error: 'Method not allowed.',
    });
  }

  if (url.pathname === '/api/health-check') {
    return sendJson(response, 200, {
      status: 'NEWSGRID news server is running.',
      configured: Boolean(API_KEY),
      categories,

      cache: Object.fromEntries(
        categories.map((category) => [
          category,
          {
            articles: cache[category].articles.length,
            updatedAt: cache[category].updatedAt
              ? new Date(cache[category].updatedAt).toISOString()
              : null,
          },
        ])
      ),
    });
  }

  const match = url.pathname.match(/^\/api\/news\/([a-z-]+)$/);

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

  try {
    const result = await getNews(category);
    return sendJson(response, 200, result);
  } catch (error) {
    return sendJson(response, 503, {
      error: 'Unable to retrieve news at this time.',
      details: error.message,
      retryAfter: error.status === 429 ? 60 : 30,
    });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`NEWSGRID news server running on port ${PORT}`);

  if (!API_KEY) {
    console.log('Warning: GNEWS_API_KEY has not been configured.');
  } else {
    console.log('GNews API key configured.');
  }

  console.log('Available categories:', categories.join(', '));
});
