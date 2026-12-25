
import React from 'react';
import '../css/technology-category.css';
import LiveCategoryPage from './LiveCategoryPage';

const wallpaperPools = [
  [
    '/images/news/category-wallpapers/technology-1a.jpg',
    '/images/news/category-wallpapers/technology-1b.jpg',
    '/images/news/category-wallpapers/technology-1c.jpg',
  ],
  [
    '/images/news/category-wallpapers/technology-2a.jpg',
    '/images/news/category-wallpapers/technology-2b.jpg',
    '/images/news/category-wallpapers/technology-2c.jpg',
  ],
  [
    '/images/news/category-wallpapers/technology-3a.jpg',
    '/images/news/category-wallpapers/technology-3b.jpg',
    '/images/news/category-wallpapers/technology-3c.jpg',
  ],
];

const footerLinks = [
  { label: 'HEALTH', path: '/category/health' },
  { label: 'KOREAN ENTERTAINMENT', path: '/category/entertainment' },
  { label: 'INTERNATIONAL', path: '/category/international' },
  { label: 'EDUCATION', path: '/category/education' },
];

export default function TechnologyCategory() {
  return (
    <LiveCategoryPage
      category="technology"
      categoryName="Technology"
      desk="TECHNOLOGY DESK"
      masthead="NEWSGRID · TECHNOLOGY"
      wallpaperPools={wallpaperPools}
      footerLinks={footerLinks}
    />
  );
}
