
import React from 'react';
import '../css/technology-category.css';
import '../css/international-category.css';
import LiveCategoryPage from './LiveCategoryPage';

const wallpaperPools = [
  [
    '/images/news/category-wallpapers/international-1a.jpg',
    '/images/news/category-wallpapers/international-1b.jpg',
    '/images/news/category-wallpapers/international-1c.jpg',
  ],
  [
    '/images/news/category-wallpapers/international-2a.jpg',
    '/images/news/category-wallpapers/international-2b.jpg',
    '/images/news/category-wallpapers/international-2c.jpg',
  ],
  [
    '/images/news/category-wallpapers/international-3a.jpg',
    '/images/news/category-wallpapers/international-3b.jpg',
    '/images/news/category-wallpapers/international-3c.jpg',
  ],
];

const footerLinks = [
  { label: 'TECHNOLOGY', path: '/category/technology' },
  { label: 'HEALTH', path: '/category/health' },
  { label: 'KOREAN ENTERTAINMENT', path: '/category/entertainment' },
  { label: 'EDUCATION', path: '/category/education' },
];

export default function InternationalCategory() {
  return (
    <LiveCategoryPage
      category="international"
      categoryName="International"
      desk="INTERNATIONAL DESK"
      masthead="NEWSGRID · INTERNATIONAL"
      wallpaperPools={wallpaperPools}
      footerLinks={footerLinks}
    />
  );
}
