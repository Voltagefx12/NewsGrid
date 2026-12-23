
import React from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import '../css/news-home.css';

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

const latestStories = [
  {
    id: 1,
    category: 'K-POP',
    title: 'Latest developments in the Korean music industry',
    description: 'Industry updates and developments',
    image: '/images/news/kpop.jpg',
  },
  {
    id: 2,
    category: 'K-DRAMA',
    title: 'New developments across Korean television and drama',
    description: 'Actors, productions and releases',
    image: '/images/news/kdrama.jpg',
  },
  {
    id: 3,
    category: 'CELEBRITY',
    title: 'The latest updates on Korean actors and entertainers',
    description: 'Celebrity news and appearances',
    image: '/images/news/celebrity.jpg',
  },
  {
    id: 4,
    category: 'INDUSTRY',
    title: 'Developments shaping Korean entertainment',
    description: 'Agencies, business and industry news',
    image: '/images/news/industry.png',
  },
];

function StoryImage({ src, alt }) {
  return (
    <div className="ng-image">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
}

function Home() {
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

        {/* BREAKING NEWS */}
        <div className="ng-breaking-strip">
          <span>BREAKING NEWS</span>
          <p>THE LATEST FROM KOREAN ENTERTAINMENT</p>
        </div>

        {/* FEATURED STORIES */}
        <section className="ng-featured">

          <div className="ng-section-heading">
            <span>TOP STORIES</span>
            <span>FEATURED</span>
          </div>

          <div className="ng-feature-layout">

            {/* MAIN FEATURE + QUOTATION */}
            <div className="ng-main-column">

              <article className="ng-main-feature">

                <div className="ng-presentation-label">
                  ACADEMIC PRESENTATION · FICTIONAL SCENARIO
                </div>

                <Link
                  to="/story/park-hyung-sik-agency-dispute"
                  className="ng-main-feature-link"
                >
                  <StoryImage
                    src="/images/news/park-hyung-sik-main.jpg"
                    alt="Park Hyung-sik"
                  />

                  <div className="ng-main-feature-content">
                    <span className="ng-category">
                      BREAKING NEWS
                    </span>

                    <h2>
                      Park Hyung-sik’s Agency Dispute Escalates:
                      Former Agency P&Studio Reportedly Demands
                      $2 Million as Actor Seeks Legal Freedom to Join RÊVE
                    </h2>

                    <span className="ng-location">
                      SEOUL, SOUTH KOREA
                    </span>

                    <span className="ng-read-more">
                      READ FULL STORY ↗
                    </span>
                  </div>
                </Link>

              </article>

              {/* QUOTATION */}
              <div className="ng-quote-panel">
                <span className="ng-quote-heading">
                  FROM THE ARTICLE
                </span>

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

            {/* SECONDARY FEATURES */}
            <div className="ng-side-column">

              {featuredStories.map((story) => (
                <Link
                  to={story.link}
                  className="ng-side-feature"
                  key={story.category}
                >
                  <StoryImage
                    src={story.image}
                    alt={story.category}
                  />

                  <div className="ng-side-feature-content">
                    <span className="ng-category">
                      {story.category}
                    </span>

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

        {/* LATEST HEADLINES */}
        <section className="ng-latest">

          <div className="ng-section-heading">
            <span>LATEST HEADLINES</span>
            <span>MORE STORIES</span>
          </div>

          <div className="ng-latest-grid">
            {latestStories.map((story) => (
              <article
                className="ng-latest-card"
                key={story.id}
              >
                <StoryImage
                  src={story.image}
                  alt={story.category}
                />

                <div className="ng-latest-content">
                  <span className="ng-category">
                    {story.category}
                  </span>

                  <h3>{story.title}</h3>

                  <p>{story.description}</p>
                </div>

                <span className="ng-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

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
