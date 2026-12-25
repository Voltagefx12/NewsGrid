import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../css/news-navbar.css';

const categories = [
  {
    name: 'Korean Entertainment',
    path: '/category/entertainment',
    color: 'entertainment',
    icon: (
      <>
        <path d="M3 7h18v14H3z" />
        <path d="m3 7 2-4h16l-2 4" />
        <path d="m8 3 3 4M14 3l3 4" />
        <path d="M7 11h10" />
      </>
    ),
  },
  {
    name: 'Technology',
    path: '/category/technology',
    color: 'technology',
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </>
    ),
  },
  {
    name: 'Health',
    path: '/category/health',
    color: 'health',
    icon: (
      <>
        <path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
        <path d="M4 12h4l2-3 3 6 2-3h5" />
      </>
    ),
  },
  {
    name: 'Education',
    path: '/category/education',
    color: 'education',
    icon: (
      <>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
      </>
    ),
  },
  {
    name: 'International',
    path: '/category/international',
    color: 'international',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
  },
];

const topics = [
  'K-POP',
  'ARTIFICIAL INTELLIGENCE',
  'GLOBAL NEWS',
  'K-DRAMA',
  'TECHNOLOGY',
  'HEALTH',
];

function MenuIcon() {
  return (
    <span className="ng-menu-glyph" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function TopIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 7-7 7 7M12 5v14" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <>
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
    </>
  );
}

export default function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentCategory = location.pathname.match(
    /^\/category\/([^/]+)\/?$/
  )?.[1];

  const navCategories = currentCategory
    ? [
        {
          name: 'Home',
          path: '/',
          color: 'home',
          icon: <HomeIcon />,
        },
        ...categories.filter(
          (category) =>
            category.path.split('/')[2] !== currentCategory
        ),
      ]
    : categories;

  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [search, setSearch] = useState('');
  const [panelTop, setPanelTop] = useState(18);
  const [showTopButton, setShowTopButton] = useState(false);

  const lastScrollY = useRef(0);
  const pointerStart = useRef(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const difference = currentY - lastScrollY.current;

        if (menuOpen) {
          setMenuOpen(false);
          setVisible(true);
        } else {
          if (currentY < 30 || difference < -3) {
            setVisible(true);
          } else if (difference > 3) {
            setVisible(false);
          }
        }

        if (currentY < 30) {
          setShowTopButton(false);
        } else if (difference < -3) {
          setShowTopButton(currentY >= window.innerHeight);
        } else if (difference > 3) {
          setShowTopButton(false);
        }

        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      pointerStart.current = {
        x: event.clientX,
        y: event.clientY,
        inside: Boolean(
          event.target.closest?.(
            '.ng-navigation-panel, .ng-floating-trigger'
          )
        ),
      };
    };

    const handlePointerUp = (event) => {
      if (!pointerStart.current) return;

      const start = pointerStart.current;
      pointerStart.current = null;

      const distance = Math.hypot(
        event.clientX - start.x,
        event.clientY - start.y
      );

      const endedInside = Boolean(
        event.target.closest?.(
          '.ng-navigation-panel, .ng-floating-trigger'
        )
      );

      if (menuOpen && distance < 8 && !start.inside && !endedInside) {
        setMenuOpen(false);
      }
    };

    const handlePointerCancel = () => {
      pointerStart.current = null;
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerCancel);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointercancel', handlePointerCancel);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    if (location.pathname === '/search') {
      setSearch(params.get('q') || '');
    }
  }, [location.pathname, location.search]);

  const toggleMenu = () => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }

    setPanelTop(window.scrollY + 18);
    setVisible(true);
    setMenuOpen(true);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const submitSearch = (event) => {
    event.preventDefault();

    const query = search.trim();

    if (query) {
      setMenuOpen(false);

      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div
        className={`ng-floating-nav ${
          menuOpen ? 'is-open' : visible ? 'is-visible' : 'is-hidden'
        }`}
        style={
          menuOpen
            ? { '--ng-open-position': `${panelTop}px` }
            : undefined
        }
      >
        <button
          type="button"
          className="ng-floating-trigger ng-closed-trigger"
          onClick={toggleMenu}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          <MenuIcon />
        </button>

        <div
          className={`ng-navigation-panel ${menuOpen ? 'panel-open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <div className="ng-panel-heading">
            <a href="/" className="ng-panel-brand">
              NEWSGRID<span>.</span>
            </a>

            <form
              className="ng-panel-search ng-desktop-search"
              onSubmit={submitSearch}
            >
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search NEWSGRID"
                aria-label="Search NEWSGRID"
              />

              <button type="submit" aria-label="Submit search">
                <SearchIcon />
              </button>
            </form>

            <button
              type="button"
              className="ng-floating-trigger ng-open-trigger"
              onClick={toggleMenu}
              aria-label="Close navigation menu"
            >
              <MenuIcon />
            </button>
          </div>

          <nav className="ng-category-list" aria-label="News categories">
            {navCategories.map((category) => (
              <a
                key={category.name}
                href={category.path}
                className={`ng-category-link ${category.color}`}
                onClick={closeMenu}
              >
                <span className="ng-category-symbol">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {category.icon}
                  </svg>
                </span>

                <span>{category.name}</span>
              </a>
            ))}
          </nav>

          <div className="ng-menu-divider" />

          <form className="ng-mobile-search" onSubmit={submitSearch}>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search stories, topics..."
              aria-label="Search NEWSGRID"
            />

            <button type="submit" aria-label="Submit search">
              <SearchIcon />
            </button>
          </form>

          <div className="ng-trending">
            <span className="ng-trending-label">TRENDING</span>

            <div className="ng-trending-window">
              <div className="ng-trending-track">
                {[...topics, ...topics].map((topic, index) => (
                  <span key={`${topic}-${index}`}>{topic}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`ng-scroll-top ${showTopButton ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={showTopButton ? 0 : -1}
      >
        <TopIcon />
      </button>
    </>
  );
}