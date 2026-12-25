
import React from 'react';
import '../css/technology-category.css';
import '../css/education-category.css';
import LiveCategoryPage from './LiveCategoryPage';

const wallpaperPools = [
  [
    '/images/news/category-wallpapers/education-1a.jpg',
    '/images/news/category-wallpapers/education-1b.jpg',
    '/images/news/category-wallpapers/education-1c.jpg',
  ],
  [
    '/images/news/category-wallpapers/education-2a.jpg',
    '/images/news/category-wallpapers/education-2b.jpg',
    '/images/news/category-wallpapers/education-2c.jpg',
  ],
  [
    '/images/news/category-wallpapers/education-3a.jpg',
    '/images/news/category-wallpapers/education-3b.jpg',
    '/images/news/category-wallpapers/education-3c.jpg',
  ],
];

const footerLinks = [
  { label: 'TECHNOLOGY', path: '/category/technology' },
  { label: 'HEALTH', path: '/category/health' },
  { label: 'KOREAN ENTERTAINMENT', path: '/category/entertainment' },
  { label: 'INTERNATIONAL', path: '/category/international' },
];

export default function EducationCategory() {
  return (
    <LiveCategoryPage
      category="education"
      categoryName="Education"
      desk="EDUCATION DESK"
      masthead="NEWSGRID · EDUCATION"
      wallpaperPools={wallpaperPools}
      footerLinks={footerLinks}
    />
  );
}
