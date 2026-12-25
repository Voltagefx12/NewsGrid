import React, { useEffect, useState, Suspense } from 'react';
import {
  useLocation,
  Navigate,
  Routes,
  Route,
} from 'react-router-dom';

import BreakingNewsArticle from './components/BreakingNewsArticle';
import NewsArticlePage from './components/NewsArticlePage';
import SearchResults from './components/SearchResults';

import TechnologyCategory from './components/TechnologyCategory';
import HealthCategory from './components/HealthCategory';
import EntertainmentCategory from './components/EntertainmentCategory';
import InternationalCategory from './components/InternationalCategory';
import EducationCategory from './components/EducationCategory';

import FallbackSpinner from './components/FallbackSpinner';
import NavBar from './components/NavBar';
import Home from './components/Home';
import SiteFooter from './components/SiteFooter';

import {
  PrivacyPolicy,
  TermsOfUse,
  CookiePolicy,
} from './components/SiteLegalPages';

import endpoints from './constants/endpoints';

function LegacyStoryRedirect() {
  const location = useLocation();

  return (
    <Navigate
      to={{
        pathname: '/article/entertainment/park-hyung-sik-agency-dispute',
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  );
}

function MainApp() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.routes, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error('Route loading error:', err));
  }, []);

  return (
    <div className="MainApp">
      <NavBar />

      <main className="main">
        <Suspense fallback={<FallbackSpinner />}>
          <Routes>
            {/* HOMEPAGE */}
            <Route path="/" element={<Home />} />

            {/* NEWSGRID ARCHIVE SEARCH */}
            <Route
              path="/search"
              element={<SearchResults />}
            />

            {/* FIVE CATEGORY EDITORIAL HOMEPAGES */}
            <Route
              path="/category/technology"
              element={<TechnologyCategory />}
            />

            <Route
              path="/category/health"
              element={<HealthCategory />}
            />

            <Route
              path="/category/entertainment"
              element={<EntertainmentCategory />}
            />

            <Route
              path="/category/international"
              element={<InternationalCategory />}
            />

            <Route
              path="/category/education"
              element={<EducationCategory />}
            />

            {/* FICTIONAL ENTERTAINMENT ARTICLE — PRESERVED */}
            <Route
              path="/article/entertainment/park-hyung-sik-agency-dispute"
              element={<BreakingNewsArticle />}
            />

            {/* OLD URL — REDIRECT TO THE PRESERVED ARTICLE */}
            <Route
              path="/story/park-hyung-sik-agency-dispute"
              element={<LegacyStoryRedirect />}
            />

            {/* LIVE CATEGORY ARTICLE PAGES */}
            <Route
              path="/article/:category/:slug"
              element={<NewsArticlePage />}
            />

            {/* LEGAL PAGES */}
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/terms-of-use"
              element={<TermsOfUse />}
            />

            <Route
              path="/cookie-policy"
              element={<CookiePolicy />}
            />

            {/* EXISTING PORTFOLIO ROUTES */}
            {data &&
              data.sections &&
              data.sections.map((route) => {
                const SectionComponent = React.lazy(
                  () => import(`./components/${route.component}.jsx`)
                );

                return (
                  <Route
                    key={route.headerTitle}
                    path={route.path}
                    element={
                      <SectionComponent header={route.headerTitle} />
                    }
                  />
                );
              })}
          </Routes>
        </Suspense>
      </main>

      {/* GLOBAL FOOTER — VISIBLE ON EVERY ROUTE */}
      <SiteFooter />
    </div>
  );
}

export default MainApp;