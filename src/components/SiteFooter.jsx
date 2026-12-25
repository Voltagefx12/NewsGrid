import React from 'react';
import { Link } from 'react-router-dom';
import '../css/site-footer.css';

const contactEmail = 'voltagefx6@gmail.com';

const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  contactEmail
)}&su=${encodeURIComponent('NEWSGRID Inquiry')}`;

const koreanDate = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Seoul',
});

function MailIcon() {
  return (
    <svg
      className="site-footer-mail-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m3 7 9 7 9-7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SiteFooter() {
  const currentYear = new Intl.DateTimeFormat('en', {
    year: 'numeric',
    timeZone: 'Asia/Seoul',
  }).format(new Date());

  const currentDate = koreanDate.format(new Date());

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-logo">
              NEWS<span>GRID</span>
            </Link>

            <p className="site-footer-tagline">
              News. Culture. Technology. Perspective.
            </p>

            <p className="site-footer-company">
              FALLBACK EDITORIAL COMPANY
            </p>

            <p className="site-footer-location">
              SEOUL · SOUTH KOREA
            </p>
          </div>

          <div className="site-footer-links">
            <h3>EXPLORE</h3>

            <Link to="/">Home</Link>
            <Link to="/category/technology">Technology</Link>
            <Link to="/category/health">Health</Link>
            <Link to="/category/entertainment">
              Korean Entertainment
            </Link>
            <Link to="/category/international">International</Link>
            <Link to="/category/education">Education</Link>
          </div>

          <div className="site-footer-links">
            <h3>INFORMATION</h3>

            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
            <Link to="/cookie-policy">Cookies & Site Data</Link>
          </div>

          <div className="site-footer-contact">
            <h3>CONTACT</h3>

            <a
              href={gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-email"
            >
              <MailIcon />
              <span>{contactEmail}</span>
            </a>

            <p>
              For editorial, privacy and general enquiries.
            </p>
          </div>
        </div>

        <div className="site-footer-divider" />

        <div className="site-footer-bottom">
          <div>
            <p>
              © {currentYear} FALLBACK EDITORIAL COMPANY.
              All rights reserved.
            </p>
            <p className="site-footer-operator">
              Website operator: Lord Voltage
            </p>
          </div>

          <div className="site-footer-date">
            <span>{currentDate}</span>
            <span>KST · UTC+9</span>
          </div>
        </div>

        <p className="site-footer-address">
          123 Teheran-ro, Gangnam-gu, Seoul 06133, South Korea
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;