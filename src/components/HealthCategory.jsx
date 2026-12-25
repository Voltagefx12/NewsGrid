
import React from 'react';
import '../css/technology-category.css';
import '../css/health-category.css';
import LiveCategoryPage from './LiveCategoryPage';

const wallpaperPools = [
  [
    '/images/news/category-wallpapers/health-1a.jpg',
    '/images/news/category-wallpapers/health-1b.jpg',
    '/images/news/category-wallpapers/health-1c.jpg',
  ],
  [
    '/images/news/category-wallpapers/health-2a.jpg',
    '/images/news/category-wallpapers/health-2b.jpg',
    '/images/news/category-wallpapers/health-2c.jpg',
  ],
  [
    '/images/news/category-wallpapers/health-3a.jpg',
    '/images/news/category-wallpapers/health-3b.jpg',
    '/images/news/category-wallpapers/health-3c.jpg',
  ],
];

const footerLinks = [
  { label: 'TECHNOLOGY', path: '/category/technology' },
  { label: 'KOREAN ENTERTAINMENT', path: '/category/entertainment' },
  { label: 'INTERNATIONAL', path: '/category/international' },
  { label: 'EDUCATION', path: '/category/education' },
];

export default function HealthCategory() {
  return (
    <LiveCategoryPage
      category="health"
      categoryName="Health"
      desk="HEALTH DESK"
      masthead="NEWSGRID · HEALTH"
      wallpaperPools={wallpaperPools}
      footerLinks={footerLinks}
    />
  );
}
