
import React from 'react';
import '../css/technology-category.css';
import '../css/entertainment-category.css';
import LiveCategoryPage from './LiveCategoryPage';

const wallpaperPools = [
  [
    '/images/news/category-wallpapers/entertainment-1a.jpg',
    '/images/news/category-wallpapers/entertainment-1b.jpg',
    '/images/news/category-wallpapers/entertainment-1c.jpg',
  ],
  [
    '/images/news/category-wallpapers/entertainment-2a.jpg',
    '/images/news/category-wallpapers/entertainment-2b.jpg',
    '/images/news/category-wallpapers/entertainment-2c.jpg',
  ],
  [
    '/images/news/category-wallpapers/entertainment-3a.jpg',
    '/images/news/category-wallpapers/entertainment-3b.jpg',
    '/images/news/category-wallpapers/entertainment-3c.jpg',
  ],
];

const footerLinks = [
  { label: 'TECHNOLOGY', path: '/category/technology' },
  { label: 'HEALTH', path: '/category/health' },
  { label: 'INTERNATIONAL', path: '/category/international' },
  { label: 'EDUCATION', path: '/category/education' },
];

export default function EntertainmentCategory() {
  return (
    <LiveCategoryPage
      category="entertainment"
      categoryName="Korean Entertainment"
      desk="ENTERTAINMENT NEWS NETWORK"
      masthead="NEWS · CULTURE · INDUSTRY"
      wallpaperPools={wallpaperPools}
      footerLinks={footerLinks}
    />
  );
}
