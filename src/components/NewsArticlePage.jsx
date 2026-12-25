
import React, { useEffect, useState } from 'react';
import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import '../css/news-article.css';

const categorySettings = {
  technology: {
    name: 'TECHNOLOGY',
    desk: 'NEWSGRID TECHNOLOGY DESK',
    endpoint: '/api/news/technology',
    accent: '#69a9f5',
    wallpapers: [
      '/images/news/wallpapers/technology-1.jpg',
      '/images/news/wallpapers/technology-2.jpg',
      '/images/news/wallpapers/technology-3.jpg',
    ],
  },

  health: {
    name: 'HEALTH',
    desk: 'NEWSGRID HEALTH DESK',
    endpoint: '/api/news/health',
    accent: '#65c7a5',
    wallpapers: [
      '/images/news/wallpapers/health-1.jpg',
      '/images/news/wallpapers/health-2.jpg',
      '/images/news/wallpapers/health-3.jpg',
    ],
  },

  entertainment: {
    name: 'KOREAN ENTERTAINMENT',
    desk: 'NEWSGRID ENTERTAINMENT DESK',
    endpoint: '/api/news/entertainment',
    accent: '#ed6672',
    wallpapers: [
      '/images/news/wallpapers/entertainment-1.jpg',
      '/images/news/wallpapers/entertainment-2.jpg',
      '/images/news/wallpapers/entertainment-3.jpg',
    ],
  },

  international: {
    name: 'INTERNATIONAL',
    desk: 'NEWSGRID INTERNATIONAL DESK',
    endpoint: '/api/news/international',
    accent: '#c69b63',
    wallpapers: [
      '/images/news/wallpapers/international-1.jpg',
      '/images/news/wallpapers/international-2.jpg',
      '/images/news/wallpapers/international-3.jpg',
    ],
  },

  education: {
    name: 'EDUCATION',
    desk: 'NEWSGRID EDUCATION DESK',
    endpoint: '/api/news/education',
    accent: '#8e91ef',
    wallpapers: [
      '/images/news/wallpapers/education-1.jpg',
      '/images/news/wallpapers/education-2.jpg',
      '/images/news/wallpapers/education-3.jpg',
    ],
  },
};

function slugify(value = '') {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90);
}

function randomWallpaper(wallpapers) {
  return wallpapers[Math.floor(Math.random() * wallpapers.length)];
}

function getFirstSentence(text = '') {
  const value = text.trim();

  if (!value) return '';

  const match = value.match(/^.*?[.!?](?=\s|$)/s);

  return match ? match[0].trim() : value;
}

function getArticleParagraphs(content) {
  if (!content || typeof content !== 'string') return [];

  const value = content.trim();

  if (!value) return [];

  if (/<\/?(p|div|br|h[1-6]|li)\b/i.test(value)) {
    const cleaned = value
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<\/(p|div|h[1-6]|li)>/gi, '\n\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>');

    return cleaned
      .split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  return value
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function getArticleImages(article) {
  const images = [];

  if (article.image) {
    images.push({
      src: article.image,
      caption: article.imageCaption || '',
    });
  }

  if (Array.isArray(article.images)) {
    article.images.forEach((image) => {
      const src = typeof image === 'string'
        ? image
        : image?.url || image?.src;

      if (src && !images.some((item) => item.src === src)) {
        images.push({
          src,
          caption: typeof image === 'object'
            ? image.caption || ''
            : '',
        });
      }
    });
  }

  return images;
}

function ArticleImage({ src, title, category }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`ng-live-article-placeholder ng-live-${category}`}>
        <span>NEWSGRID.</span>
        <small>{category.toUpperCase()} DESK</small>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function ArticleFigure({ image, title, category }) {
  return (
    <figure className="ng-live-main-image">
      <ArticleImage
        src={image.src}
        title={title}
        category={category}
      />

      {image.caption && (
        <figcaption>{image.caption}</figcaption>
      )}
    </figure>
  );
}

function NewsArticlePage() {
  const { category, slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const settings = categorySettings[category];

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [wallpaper, setWallpaper] = useState(() =>
    settings ? randomWallpaper(settings.wallpapers) : ''
  );

  const [wallpaperFailed, setWallpaperFailed] = useState(false);

  const handleReturn = () => {
    if (window.history.length > 1 && location.key !== 'default') {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  useEffect(() => {
    if (settings) {
      setWallpaper(randomWallpaper(settings.wallpapers));
      setWallpaperFailed(false);
    }
  }, [category, slug]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadArticle() {
      if (!settings) {
        setError('This NEWSGRID category does not exist.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');
      setArticle(null);

      try {
        const response = await fetch(settings.endpoint, {
          headers: {
            Accept: 'application/json',
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`News request failed (${response.status}).`);
        }

        const result = await response.json();

        const articles = Array.isArray(result.articles)
          ? result.articles
          : [];

        const match = articles.find(
          (item) => slugify(item.title) === slug
        );

        if (!match) {
          throw new Error(
            'This story is no longer available in the current news feed.'
          );
        }

        if (active) {
          setArticle(match);
        }
      } catch (err) {
        if (active && err.name !== 'AbortError') {
          setError(err.message || 'Unable to load this article.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadArticle();

    return () => {
      active = false;
      controller.abort();
    };
  }, [settings, slug]);

  if (!settings) {
    return (
      <main className="ng-article-page ng-live-article">
        <div className="ng-live-article-message">
          <h1>Category unavailable</h1>
          <p>This NEWSGRID category could not be found.</p>

          <button
            type="button"
            onClick={handleReturn}
            className="ng-article-return"
          >
            ← BACK TO NEWSGRID
          </button>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main
        className={`ng-article-page ng-live-article ng-live-${category}`}
        style={{ '--live-accent': settings.accent }}
      >
        <div className="ng-live-article-message">
          <span>{settings.desk}</span>
          <h1>Loading story...</h1>
          <p>Retrieving the latest report from NEWSGRID.</p>
        </div>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main
        className={`ng-article-page ng-live-article ng-live-${category}`}
        style={{ '--live-accent': settings.accent }}
      >
        <div className="ng-live-article-message">
          <span>{settings.desk}</span>
          <h1>Story unavailable</h1>
          <p>{error || 'This article could not be found.'}</p>

          <button
            type="button"
            onClick={handleReturn}
            className="ng-article-return"
          >
            ← BACK TO NEWSGRID
          </button>
        </div>
      </main>
    );
  }

  const publishedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const description = article.description || '';
  const openingSentence = getFirstSentence(description);

  const fullContent =
    article.content ||
    article.body ||
    article.text ||
    '';

  const paragraphs = getArticleParagraphs(fullContent);
  const images = getArticleImages(article);

  const leadImage = images[0] || null;
  const additionalImages = images.slice(1);

  return (
    <main
      className={`ng-article-page ng-live-article ng-live-${category}`}
      style={{ '--live-accent': settings.accent }}
    >
      <div className="ng-article-topbar">
        <Link to="/" className="ng-article-brand">
          NEWSGRID<span>.</span>
        </Link>

        <span>{settings.name}</span>
      </div>

      <header className="ng-live-hero">
        {!wallpaperFailed && (
          <img
            className="ng-live-wallpaper"
            src={wallpaper}
            alt={`${settings.name} editorial background`}
            onError={() => setWallpaperFailed(true)}
          />
        )}

        <div className="ng-live-hero-shade" />

        <div className="ng-live-hero-content">
          <span className="ng-live-category-label">
            BREAKING NEWS / {settings.name}
          </span>

          <h1>{article.title}</h1>

          <p>{openingSentence}</p>

          <div className="ng-hero-meta">
            <span>{settings.desk}</span>
            {publishedDate && <span>{publishedDate}</span>}
          </div>
        </div>
      </header>

      <div className="ng-reading-layout ng-live-reading-layout">
        <article className="ng-article-body">

          {description && (
            <div className="ng-article-intro">
              <span className="ng-article-kicker">
                THE STORY
              </span>

              <p className="ng-lead">{description}</p>
            </div>
          )}

          {leadImage && (
            <ArticleFigure
              image={leadImage}
              title={article.title}
              category={category}
            />
          )}

          {paragraphs.length > 0 ? (
            <div className="ng-live-full-article">
              {paragraphs.map((paragraph, index) => (
                <React.Fragment key={`paragraph-${index}`}>
                  <p>{paragraph}</p>

                  {additionalImages[index] && (
                    <ArticleFigure
                      image={additionalImages[index]}
                      title={article.title}
                      category={category}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div className="ng-live-source-note">
              <span>FULL ARTICLE</span>
              <p>
                The full article text is not included in the
                current news feed. The available report summary
                is displayed above. Full article content will
                appear here when the expanded API is connected.
              </p>
            </div>
          )}

          <div className="ng-live-source-note">
            <span>REPORTING CREDIT</span>

            <p>
              Reporting source: {article.source || 'News source'}.
              {publishedDate && ` Published ${publishedDate}.`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReturn}
            className="ng-article-return"
          >
            ← BACK TO NEWSGRID
          </button>
        </article>

        <aside className="ng-article-sidebar">
          <div className="ng-sidebar-block">
            <span className="ng-sidebar-label">
              NEWSGRID DESK
            </span>

            <p>{settings.desk}</p>
            <p>{settings.name}</p>
          </div>

          <div className="ng-sidebar-feature">
            <span>NEWSGRID</span>

            <h3>News. Culture. Industry.</h3>

            <p>
              Explore more reporting from the NEWSGRID editorial platform.
            </p>

            <Link to="/">EXPLORE NEWSGRID ↗</Link>
          </div>
        </aside>
      </div>

      <footer className="ng-article-footer">
        <Link to="/">
          NEWSGRID<span>.</span>
        </Link>

        <p>NEWS · CULTURE · INDUSTRY</p>
      </footer>
    </main>
  );
}

export default NewsArticlePage;
