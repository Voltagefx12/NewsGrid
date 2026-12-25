import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../css/news-search.css';

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getArticlePath(article) {
  if (article.isPresentation) {
    return '/article/entertainment/park-hyung-sik-agency-dispute';
  }

  if (
    article.url === '/story/park-hyung-sik-agency-dispute'
  ) {
    return '/article/entertainment/park-hyung-sik-agency-dispute';
  }

  return `/article/${article.category}/${slugify(article.title)}`;
}

function getKoreanCurrentDate() {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Seoul',
  }).format(new Date());
}

function formatDate(value) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

const PRESENTATION_PREVIEW =
  'SEOUL, SOUTH KOREA — A legal dispute involving South Korean actor Park Hyung-sik has intensified following his decision to end his professional relationship with his former management agency, P&Studio, and move forward with a new management company, RÊVE.';

function SearchCard({ article, presentation = false }) {
  const [koreanDate, setKoreanDate] = useState(
    getKoreanCurrentDate
  );

  useEffect(() => {
    if (!presentation) return;

    const timer = window.setInterval(() => {
      setKoreanDate(getKoreanCurrentDate());
    }, 60000);

    return () => window.clearInterval(timer);
  }, [presentation]);

  return (
    <Link
      to={getArticlePath(article)}
      className={`ng-search-card ${
        presentation ? 'ng-search-presentation' : ''
      }`}
    >
      {article.image && (
        <div className="ng-search-image">
          <img
            src={article.image}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      <div className="ng-search-card-content">
        <div className="ng-search-meta">
          <span className="ng-search-category">
            {presentation
              ? 'ACADEMIC PRESENTATION'
              : article.category}
          </span>

          {presentation ? (
            <span>{koreanDate}</span>
          ) : (
            article.publishedAt && (
              <span>{formatDate(article.publishedAt)}</span>
            )
          )}
        </div>

        <h2>{article.title}</h2>

        <p>
          {presentation
            ? PRESENTATION_PREVIEW
            : article.description ||
              article.content?.slice(0, 220) ||
              'Open this story to read more.'}
        </p>

        <div className="ng-search-source">
          {presentation
            ? 'Mina Seo'
            : article.source || 'Unknown source'}
        </div>
      </div>
    </Link>
  );
}

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [results, setResults] = useState({
    exact: [],
    related: [],
    total: 0,
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const cleanQuery = query.trim();

    if (!cleanQuery) {
      setResults({
        exact: [],
        related: [],
        total: 0,
        message: 'Enter a search term to explore NEWSGRID.',
      });
      setLoading(false);
      setError('');
      return;
    }

    const controller = new AbortController();

    async function performSearch() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(cleanQuery)}`,
          {
            method: 'GET',
            signal: controller.signal,
            headers: {
              Accept: 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Search request failed (${response.status}).`
          );
        }

        const data = await response.json();

        setResults({
          exact: Array.isArray(data.exact) ? data.exact : [],
          related: Array.isArray(data.related) ? data.related : [],
          total: Number(data.total) || 0,
          message: data.message || '',
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('NEWSGRID search error:', err);
          setError(
            'Search is temporarily unavailable. Please try again.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    performSearch();

    return () => controller.abort();
  }, [query]);

  return (
    <section className="ng-search-page">
      <header className="ng-search-header">
        <span className="ng-search-eyebrow">
          NEWSGRID ARCHIVE
        </span>

        <h1>Search NEWSGRID</h1>

        {query && (
          <p>
            Results for <strong>“{query}”</strong>
          </p>
        )}
      </header>

      {loading && (
        <div className="ng-search-status">
          Searching the NEWSGRID archive...
        </div>
      )}

      {error && (
        <div className="ng-search-status ng-search-error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {results.total > 0 ? (
            <div className="ng-search-count">
              {results.total}{' '}
              {results.total === 1 ? 'story' : 'stories'} found
              in the NEWSGRID archive
            </div>
          ) : (
            <div className="ng-search-empty">
              <h2>No stories found on NEWSGRID.</h2>
              <p>
                We couldn't find an exact or related story in our
                saved archive for this search.
              </p>
            </div>
          )}

          {results.exact.length > 0 && (
            <section className="ng-search-section">
              <h2>Matching stories</h2>

              <div className="ng-search-grid">
                {results.exact.map((article, index) => (
                  <SearchCard
                    key={
                      article.id ||
                      article.url ||
                      `${article.title}-${index}`
                    }
                    article={article}
                    presentation={article.isPresentation}
                  />
                ))}
              </div>
            </section>
          )}

          {results.related.length > 0 && (
            <section className="ng-search-section">
              <h2>Related stories</h2>

              <div className="ng-search-grid">
                {results.related.map((article, index) => (
                  <SearchCard
                    key={
                      article.id ||
                      article.url ||
                      `${article.title}-${index}`
                    }
                    article={article}
                    presentation={article.isPresentation}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </section>
  );
}