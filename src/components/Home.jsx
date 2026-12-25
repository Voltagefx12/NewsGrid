
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import '../css/news-home.css';
import '../css/news-showcases.css';

const REFRESH_INTERVAL = 6 * 60 * 60 * 1000;

const featuredStories = [
  {
    category: 'LEGAL DEVELOPMENTS',
    title: 'Park Hyung-sik Appoints Legal Representation',
    description: 'The legal team prepares to challenge the former agency’s demands.',
    image: '/images/news/park-hyung-sik-second.jpg',
    link: '/story/park-hyung-sik-agency-dispute#representation',
  },
  {
    category: 'COURT PROCEEDINGS',
    title: 'Legal Action at the Seoul Central District Court',
    description: 'The contractual disagreement moves towards a potential legal battle.',
    image: '/images/news/court-building.jpg',
    link: '/story/park-hyung-sik-agency-dispute#court',
  },
];

const showcaseSettings = {
  international: {
    category: 'INTERNATIONAL',
    endpoint: '/api/news/international',
    latestCategories: [
      'WORLD AFFAIRS',
      'DIPLOMACY',
      'GLOBAL DEVELOPMENTS',
      'POLITICS',
    ],
  },

  technology: {
    category: 'TECHNOLOGY',
    endpoint: '/api/news/technology',
    latestCategories: [
      'GADGETS',
      'SOFTWARE',
      'CYBERSECURITY',
      'ARTIFICIAL INTELLIGENCE',
    ],
  },

  health: {
    category: 'HEALTH',
    endpoint: '/api/news/health',
    latestCategories: [
      'PUBLIC HEALTH',
      'WELLNESS',
      'MEDICAL RESEARCH',
      'MEDICINE',
    ],
  },

  education: {
    category: 'EDUCATION',
    endpoint: '/api/news/education',
    latestCategories: [
      'UNIVERSITIES',
      'SCHOLARSHIPS',
      'ACADEMIC RESEARCH',
      'STUDENT AFFAIRS',
    ],
  },
};

const entertainmentCategories = [
  'K-POP',
  'K-DRAMA',
  'CELEBRITY',
  'INDUSTRY',
];

function slugify(value = '') {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90);
}

function getArticlePath(category, article) {
  return `/article/${category.toLowerCase()}/${slugify(article.title)}`;
}

function StoryImage({ src, alt, category = 'NEWS' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const hasImage = Boolean(src) && !failed;

  return (
    <div
      className={`ng-image ${hasImage ? '' : 'ng-image-fallback'} ng-image-${category.toLowerCase()}`}
      aria-label={hasImage ? alt : `${category} image placeholder`}
    >
      {hasImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="ng-image-placeholder">
          <span className="ng-image-placeholder-mark">N.</span>
          <span>{category} DESK</span>
        </div>
      )}
    </div>
  );
}

function useNewsFeed(endpoint) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNews = useCallback(async (signal) => {
    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal,
      });

      if (!response.ok) {
        throw new Error(`News request failed (${response.status})`);
      }

      const result = await response.json();
      const receivedArticles = Array.isArray(result.articles)
        ? result.articles
        : [];

      if (!receivedArticles.length) {
        throw new Error('No articles were returned by the news feed.');
      }

      setArticles(receivedArticles);
      setError('');
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Unable to load news at the moment.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [endpoint]);

  useEffect(() => {
    const controller = new AbortController();

    loadNews(controller.signal);

    const refreshTimer = window.setInterval(() => {
      loadNews();
    }, REFRESH_INTERVAL);

    return () => {
      controller.abort();
      window.clearInterval(refreshTimer);
    };
  }, [loadNews]);

  return { articles, loading, error };
}

function getArticle(article, fallbackCategory) {
  return {
    category: fallbackCategory,
    title: article?.title || 'Story headline unavailable',
    description: article?.description || 'Read the latest developments.',
    image: article?.image || '',
    source: article?.source || 'News source',
    publishedAt: article?.publishedAt || '',
    url: article?.url || '',
  };
}

function classifyEntertainmentArticle(article) {
  const text = `${article?.title || ''} ${article?.description || ''}`.toLowerCase();

  if (
    /\bk-pop\b|\bkpop\b|\bbts\b|\bblackpink\b|\bstray kids\b|\btwice\b|\bidol group\b|\bkorean pop\b/.test(text)
  ) {
    return 'K-POP';
  }

  if (
    /\bk-drama\b|\bkdrama\b|\bkorean drama\b|\bkorean series\b|\bkorean television drama\b/.test(text)
  ) {
    return 'K-DRAMA';
  }

  if (
    /\bactor\b|\bactress\b|\bcelebrity\b|\bsinger\b|\bentertainer\b|\bstar\b/.test(text)
  ) {
    return 'CELEBRITY';
  }

  if (
    /\bagency\b|\bindustry\b|\bpartnership\b|\bentertainment business\b|\bmou\b|\bmanagement company\b/.test(text)
  ) {
    return 'INDUSTRY';
  }

  return 'KOREAN ENTERTAINMENT';
}

function getEntertainmentLatestStories(articles) {
  const available = articles.map((article) => ({
    ...article,
    category: classifyEntertainmentArticle(article),
  }));

  const selected = [];

  entertainmentCategories.forEach((category) => {
    const match = available.find(
      (article) =>
        article.category === category &&
        !selected.some((item) => item.url === article.url)
    );

    if (match) selected.push(match);
  });

  available.forEach((article) => {
    if (
      selected.length < 4 &&
      !selected.some((item) => item.url === article.url)
    ) {
      selected.push(article);
    }
  });

  return selected.slice(0, 4).map((article, index) =>
    getArticle(
      article,
      article.category || entertainmentCategories[index]
    )
  );
}

function CategoryShowcase({ section, articles, loading, error }) {
  const stories = articles.map((article, index) =>
    getArticle(
      article,
      index === 0
        ? 'BREAKING NEWS'
        : index === 1
          ? 'LATEST DEVELOPMENTS'
          : index === 2
            ? 'INDUSTRY UPDATE'
            : section.latestCategories[index - 3] || 'LATEST NEWS'
    )
  );

  const mainStory = stories[0];
  const sideStories = stories.slice(1, 3);
  const latestStories = stories.slice(3, 7);
  const categoryKey = section.category.toLowerCase();

  return (
    <section
      className={`ng-category-showcase ng-${categoryKey}-showcase`}
    >
      <div className="ng-section-heading">
        <span>BREAKING NEWS</span>
        <span>FEATURED</span>
      </div>

      {loading && !stories.length ? (
        <div className="ng-showcase-status">
          Loading the latest {categoryKey} news...
        </div>
      ) : error && !stories.length ? (
        <div className="ng-showcase-status">
          Unable to load {categoryKey} news.
          <p>{error}</p>
        </div>
      ) : mainStory ? (
        <>
          <div className="ng-showcase-layout">
            <div className="ng-showcase-left">
              <Link
                to={getArticlePath(categoryKey, mainStory)}
                className="ng-showcase-main"
              >
                <StoryImage
                  src={mainStory.image}
                  alt={mainStory.title}
                  category={section.category}
                />

                <div className="ng-showcase-main-content">
                  <span className="ng-category">BREAKING NEWS</span>

                  <h2>{mainStory.title}</h2>

                  <p>{mainStory.description}</p>

                  <div className="ng-showcase-meta">
                    <span>{section.category}</span>
                    <span>{mainStory.source}</span>
                    {mainStory.publishedAt && (
                      <span>
                        {new Date(mainStory.publishedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  <span className="ng-showcase-explore">
                    EXPLORE {section.category} ↗
                  </span>
                </div>
              </Link>

              <div className="ng-showcase-quote">
                <span className="ng-showcase-quote-label">
                  NEWSGRID EDITORIAL BRIEF
                </span>

                <span className="ng-showcase-quote-mark">“</span>

                <blockquote>
                  {mainStory.description}
                </blockquote>

                <span className="ng-showcase-quote-attribution">
                  — {section.category} DESK · BASED ON REPORTING BY {mainStory.source}
                </span>
              </div>
            </div>

            <div className="ng-showcase-side">
              {sideStories.map((story, index) => (
                <Link
                  to={getArticlePath(categoryKey, story)}
                  className="ng-showcase-side-story"
                  key={`${story.title}-${index}`}
                >
                  <StoryImage
                    src={story.image}
                    alt={story.title}
                    category={section.category}
                  />

                  <div className="ng-showcase-side-content">
                    <span className="ng-category">
                      {story.category}
                    </span>

                    <h3>{story.title}</h3>
                    <p>{story.description}</p>

                    <span className="ng-showcase-explore">
                      READ STORY ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="ng-section-heading ng-category-latest-heading">
            <span>LATEST STORIES — {section.category}</span>
            <span>MORE IN {section.category} ↗</span>
          </div>

          <div className="ng-category-latest-grid">
            {latestStories.map((story, index) => (
              <Link
                to={getArticlePath(categoryKey, story)}
                className="ng-category-latest-card"
                key={`${story.title}-${index}`}
              >
                <StoryImage
                  src={story.image}
                  alt={story.title}
                  category={section.category}
                />

                <div className="ng-category-latest-content">
                  <span className="ng-category">{story.category}</span>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <span className="ng-showcase-explore">READ STORY ↗</span>
                </div>
              </Link>
            ))}
          </div>

          {loading && (
            <p className="ng-feed-update-note">Updating news...</p>
          )}
        </>
      ) : null}
    </section>
  );
}
function getKoreanDateTime() {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Seoul',
  }).format(new Date());
}

function PresentationLabel() {
  const [dateTime, setDateTime] = useState(getKoreanDateTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDateTime(getKoreanDateTime());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="ng-presentation-label">
      <div className="ng-presentation-track">
        <span>
          ACADEMIC PRESENTATION · FICTIONAL SCENARIO
          <span className="ng-presentation-time">{dateTime} KST</span>
        </span>

        <span aria-hidden="true">
          ACADEMIC PRESENTATION · FICTIONAL SCENARIO
          <span className="ng-presentation-time">{dateTime} KST</span>
        </span>
      </div>
    </div>
  );
}
function Home() {
  const entertainmentFeed = useNewsFeed('/api/news/entertainment');
  const internationalFeed = useNewsFeed(showcaseSettings.international.endpoint);
  const technologyFeed = useNewsFeed(showcaseSettings.technology.endpoint);
  const healthFeed = useNewsFeed(showcaseSettings.health.endpoint);
  const educationFeed = useNewsFeed(showcaseSettings.education.endpoint);

  const entertainmentStories = getEntertainmentLatestStories(
    entertainmentFeed.articles
  );

  return (
    <Fade triggerOnce>
      <main className="ng-home">
        {/* MASTHEAD */}
        <header className="ng-masthead">
          <div className="ng-topline">
            <span>KOREAN ENTERTAINMENT</span>
            <span>NEWS · CULTURE · INDUSTRY</span>
          </div>

          <h1>NEWSGRID<span>.</span></h1>

          <div className="ng-bottomline">
            <span>SEOUL · SOUTH KOREA</span>
            <span>ENTERTAINMENT NEWS NETWORK</span>
          </div>
        </header>

        {/* FICTIONAL KOREAN ENTERTAINMENT FEATURE — PRESERVED */}
        <section className="ng-featured">
          <div className="ng-section-heading">
            <span>TOP STORIES</span>
            <span>FEATURED</span>
          </div>

          <div className="ng-feature-layout">
            <div className="ng-main-column">
              <article className="ng-main-feature">
<PresentationLabel />

                <Link
                  to="/story/park-hyung-sik-agency-dispute"
                  className="ng-main-feature-link"
                >
                  <StoryImage
                    src="/images/news/park-hyung-sik-main.jpg"
                    alt="Park Hyung-sik"
                    category="ENTERTAINMENT"
                  />

                  <div className="ng-main-feature-content">
                    <span className="ng-category">BREAKING NEWS</span>

                    <h2>
                      Park Hyung-sik’s Agency Dispute Escalates:
                      Former Agency P&Studio Reportedly Demands
                      $2 Million as Actor Seeks Legal Freedom to Join RÊVE
                    </h2>

                    <span className="ng-location">
                      SEOUL, SOUTH KOREA
                    </span>

                    <span className="ng-read-more">
                      EXPLORE KOREAN ENTERTAINMENT ↗
                    </span>
                  </div>
                </Link>
              </article>

              <div className="ng-quote-panel">
                <span className="ng-quote-heading">FROM THE ARTICLE</span>

                <blockquote>
                  “We believe our client has the right to make
                  independent decisions concerning his professional
                  future. The contractual claims being presented by
                  the former agency will be carefully examined.”
                </blockquote>

                <span className="ng-quote-attribution">
                  — Attorney Kang Min jae
                </span>
              </div>
            </div>

            <div className="ng-side-column">
              {featuredStories.map((story) => (
                <Link
                  to={story.link}
                  className={`ng-side-feature ${
                    story.image === '/images/news/park-hyung-sik-second.jpg'
                      ? 'ng-park-side-feature'
                      : ''
                  }`}
                  key={story.category}
                >
                  <StoryImage
                    src={story.image}
                    alt={story.category}
                    category="ENTERTAINMENT"
                  />

                  <div className="ng-side-feature-content">
                    <span className="ng-category">{story.category}</span>
                    <h3>{story.title}</h3>
                    <p>{story.description}</p>
                    <span className="ng-side-read-more">
                      EXPLORE STORY ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE KOREAN ENTERTAINMENT STORIES */}
        <section className="ng-latest">
          <div className="ng-section-heading">
            <span>LATEST STORIES — KOREAN ENTERTAINMENT</span>
            <Link to="/?category=entertainment">
              MORE IN KOREAN ENTERTAINMENT ↗
            </Link>
          </div>

          {entertainmentFeed.loading && !entertainmentStories.length ? (
            <div className="ng-showcase-status">
              Loading the latest Korean entertainment news...
            </div>
          ) : entertainmentFeed.error && !entertainmentStories.length ? (
            <div className="ng-showcase-status">
              Unable to load Korean entertainment news.
              <p>{entertainmentFeed.error}</p>
            </div>
          ) : (
            <div className="ng-latest-grid">
              {entertainmentStories.map((story, index) => (
                <Link
                  to={getArticlePath('entertainment', story)}
                  className="ng-latest-card"
                  key={`${story.title}-${index}`}
                >
                  <StoryImage
                    src={story.image}
                    alt={story.title}
                    category="ENTERTAINMENT"
                  />

                  <div className="ng-latest-content">
                    <span className="ng-category">{story.category}</span>
                    <h3>{story.title}</h3>
                    <p>{story.description}</p>

                    <div className="ng-showcase-meta">
                      <span>{story.source}</span>
                      {story.publishedAt && (
                        <span>
                          {new Date(story.publishedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <span className="ng-showcase-explore">READ STORY ↗</span>
                  </div>

                  <span className="ng-arrow">↗</span>
                </Link>
              ))}
            </div>
          )}

          {entertainmentFeed.loading && entertainmentStories.length > 0 && (
            <p className="ng-feed-update-note">
              Updating Korean entertainment news...
            </p>
          )}
        </section>

        {/* INTERNATIONAL — BEFORE TECHNOLOGY */}
        <CategoryShowcase
          section={showcaseSettings.international}
          articles={internationalFeed.articles}
          loading={internationalFeed.loading}
          error={internationalFeed.error}
        />

        {/* TECHNOLOGY */}
        <CategoryShowcase
          section={showcaseSettings.technology}
          articles={technologyFeed.articles}
          loading={technologyFeed.loading}
          error={technologyFeed.error}
        />

        {/* HEALTH */}
        <CategoryShowcase
          section={showcaseSettings.health}
          articles={healthFeed.articles}
          loading={healthFeed.loading}
          error={healthFeed.error}
        />

        {/* EDUCATION */}
        <CategoryShowcase
          section={showcaseSettings.education}
          articles={educationFeed.articles}
          loading={educationFeed.loading}
          error={educationFeed.error}
        />

        {/* FOOTER */}
        <footer className="ng-footer">
          <h2>NEWSGRID<span>.</span></h2>
          <p>KOREAN ENTERTAINMENT · NEWS & CULTURE</p>
          <span>INDEPENDENT EDITORIAL PROJECT</span>
        </footer>
      </main>
    </Fade>
  );
}

export default Home;
