
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/news-article.css';

function BreakingNewsArticle() {
  const location = useLocation();

  useEffect(() => {
    const scrollToTarget = () => {
      if (location.hash) {
        const targetId = location.hash.substring(1);
        const target = document.getElementById(targetId);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant',
        });
      }
    };

    // Allow the page to render before locating the section.
    const frame = requestAnimationFrame(scrollToTarget);

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <main className="ng-article-page">

      {/* ARTICLE MASTHEAD */}
      <div className="ng-article-topbar">
        <Link to="/" className="ng-article-brand">
          NEWSGRID<span>.</span>
        </Link>

        <span>ENTERTAINMENT / BREAKING NEWS</span>
      </div>

      {/* HERO */}
      <header className="ng-article-hero">
        <img
          src="/images/news/newsgrid-seoul-hero.png"
          alt="Seoul cityscape used as the background for this fictional presentation"
        />

        <div className="ng-hero-shade" />

        <div className="ng-hero-content">
          <div className="ng-article-disclosure">
            ACADEMIC PRESENTATION · FICTIONAL SCENARIO
          </div>

          <span className="ng-hero-category">
            BREAKING NEWS / ENTERTAINMENT
          </span>

          <h1>
            Park Hyung-sik’s Agency Dispute Escalates:
            Former Agency P&Studio Reportedly Demands
            $2 Million as Actor Seeks Legal Freedom to Join RÊVE
          </h1>

          <div className="ng-hero-meta">
            <span>SEOUL, SOUTH KOREA</span>
            <span>NEWSGRID EDITORIAL</span>
          </div>
        </div>
      </header>

      {/* ARTICLE BODY */}
      <div className="ng-reading-layout">

        <article className="ng-article-body">

          {/* OPENING */}
          <div
            className="ng-article-intro"
            id="the-dispute"
          >
            <span className="ng-article-kicker">
              THE DISPUTE
            </span>

            <p className="ng-lead">
              SEOUL, SOUTH KOREA — A legal dispute involving South Korean
              actor Park Hyung-sik has intensified following his decision
              to end his professional relationship with his former
              management agency, P&Studio, and move forward with a new
              management company, RÊVE.
            </p>
          </div>

          <p>
            Tensions escalated after P&Studio allegedly refused to
            release the actor from his existing exclusive management
            agreement without payment of approximately $2 million
            (approximately ₩2.9 billion).
          </p>

          <p>
            Despite Park Hyung-sik’s reported decision to move on and
            establish a new professional relationship with RÊVE,
            P&Studio allegedly continues to exercise control over aspects
            of his professional activities, including his official social
            media accounts, business communications, advertising
            arrangements and entertainment schedules.
          </p>

          {/* LEGAL REPRESENTATION */}
          <section
            className="ng-article-section"
            id="representation"
          >
            <span className="ng-section-number">
              THE REPRESENTATION
            </span>

            <h2>
              PARK HYUNG-SIK APPOINTS LEGAL REPRESENTATION
            </h2>

            <p>
              In response to the escalating disagreement, Park Hyung-sik
              has appointed attorney Kang Min jae, a senior litigation
              lawyer at Minjae & Associates, to represent him in the
              dispute.
            </p>

            <p>
              His legal team is reportedly preparing to challenge the
              former agency’s demand and seek a formal determination of
              the actor’s contractual rights.
            </p>

            <blockquote>
              <span className="ng-quote-mark">“</span>
              We believe our client has the right to make independent
              decisions concerning his professional future. The
              contractual claims being presented by the former agency
              will be carefully examined, and we intend to pursue all
              appropriate legal remedies to protect our client’s rights
              and interests.

              <span className="ng-quote-attribution">
                — Attorney Kang Min jae
              </span>
            </blockquote>

            <figure className="ng-inline-image">
              <img
                src="/images/news/park-hyung-sik-legal.jpg"
                alt="Park Hyung-sik photograph"
                loading="lazy"
              />

              <figcaption>
                Photograph used in this fictional presentation scenario.
              </figcaption>
            </figure>
          </section>

          {/* COURT PROCEEDINGS */}
          <section
            className="ng-article-section"
            id="court"
          >
            <span className="ng-section-number">
              THE COURT
            </span>

            <h2>
              LEGAL ACTION AT THE SEOUL CENTRAL DISTRICT COURT
            </h2>

            <p>
              The dispute is now heading towards a potential legal battle
              at the Seoul Central District Court, one of South Korea’s
              major courts.
            </p>

            <p>
              Park Hyung-sik’s legal team intends to seek clarification
              regarding the validity of the existing exclusive management
              agreement, the disputed $2 million termination demand and
              the former agency’s continued control over his professional
              accounts.
            </p>

            <figure className="ng-inline-image ng-wide-image">
              <img
                src="/images/news/court-building.jpg"
                alt="Court building"
                loading="lazy"
              />

              <figcaption>
                Court building photograph illustrating the legal
                proceedings described in this fictional scenario.
              </figcaption>
            </figure>

            <p>
              The actor’s legal representatives may also seek provisional
              court measures to prevent further interference with his
              professional activities while the contractual dispute is
              being resolved.
            </p>
          </section>

          {/* FORMER AGENCY */}
          <section
            className="ng-article-section"
            id="agency"
          >
            <span className="ng-section-number">
              THE FORMER AGENCY
            </span>

            <h2>P&STUDIO’S POSITION</h2>

            <p>
              P&Studio maintains that the existing contract remains
              legally binding and that the financial demand is supported
              by the agreement previously signed by both parties.
            </p>

            <p>
              The former agency may argue that Park Hyung-sik cannot
              transfer his professional management to another company
              without first resolving his contractual obligations.
            </p>
          </section>

          {/* RÊVE */}
          <section
            className="ng-article-section"
            id="transition"
          >
            <span className="ng-section-number">
              THE PROPOSED TRANSITION
            </span>

            <h2>RÊVE AWAITS LEGAL CLARIFICATION</h2>

            <p>
              RÊVE, the actor’s proposed new management company, is
              reportedly prepared to oversee his future entertainment
              activities once the contractual disagreement is resolved.
            </p>

            <p>
              However, the uncertainty surrounding the former agency’s
              management rights and control over official accounts could
              complicate the transition.
            </p>

            <figure className="ng-inline-image">
              <img
                src="/images/news/korean-justice.jpg"
                alt="South Korean flag and judicial gavel"
                loading="lazy"
              />

              <figcaption>
                Legal imagery used for the presentation.
              </figcaption>
            </figure>
          </section>

          {/* WHAT HAPPENS NEXT */}
          <section
            className="ng-article-section ng-next-section"
            id="next"
          >
            <span className="ng-section-number">
              WHAT COMES NEXT?
            </span>

            <h2>WHAT HAPPENS NEXT?</h2>

            <p>The central questions remain:</p>

            <ul className="ng-question-list">
              <li>
                Will Park Hyung-sik be required to pay the alleged
                $2 million?
              </li>

              <li>
                Can P&Studio legally continue controlling his official
                accounts?
              </li>

              <li>
                Will the Seoul Central District Court recognise the
                termination of his former management agreement?
              </li>

              <li>
                Can RÊVE officially assume responsibility for his career
                while the contractual dispute remains unresolved?
              </li>
            </ul>

            <p>
              For now, the legal battle represents a major turning point
              in the actor’s professional journey, with the final outcome
              depending on the contractual evidence and decisions of the
              court.
            </p>
          </section>

          {/* FICTIONAL PRESENTATION DISCLOSURE */}
          <div className="ng-final-disclosure">
            <span>EDITORIAL NOTICE</span>

            <h3>
              ACADEMIC PRESENTATION · FICTIONAL SCENARIO
            </h3>

            <p>
              This article is a fictional scenario created for educational
              purposes. It does not report verified events, allegations,
              legal proceedings or statements involving Park Hyung-sik,
              P&Studio, RÊVE or the named individuals.
            </p>
          </div>

          <Link
            to="/"
            className="ng-article-return"
          >
            ← BACK TO NEWSGRID
          </Link>

        </article>

        {/* DESKTOP SIDEBAR */}
        <aside className="ng-article-sidebar">

          <div className="ng-sidebar-block">
            <span className="ng-sidebar-label">
              IN THIS STORY
            </span>

            <a href="#the-dispute">The dispute</a>
            <a href="#representation">Legal representation</a>
            <a href="#court">Court proceedings</a>
            <a href="#agency">P&Studio's position</a>
            <a href="#transition">RÊVE's transition</a>
            <a href="#next">What happens next?</a>
          </div>

          <div className="ng-sidebar-feature">
            <span>NEWSGRID</span>

            <h3>News. Culture. Industry.</h3>

            <p>
              Explore more stories from the NEWSGRID editorial platform.
            </p>

            <Link to="/">
              EXPLORE NEWSGRID ↗
            </Link>
          </div>

        </aside>

      </div>

      {/* FOOTER */}
      <footer className="ng-article-footer">
        <Link to="/">
          NEWSGRID<span>.</span>
        </Link>

        <p>NEWS · CULTURE · INDUSTRY</p>
      </footer>

    </main>
  );
}

export default BreakingNewsArticle;
