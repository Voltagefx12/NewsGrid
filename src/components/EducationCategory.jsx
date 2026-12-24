import React from 'react';
import { Link } from 'react-router-dom';
import '../css/technology-category.css';
import '../css/education-category.css';

const wallpaperFeatures = [
  {
    number: '01',
    image: '/images/news/wallpapers/education-1.jpg',
    label: 'THE BIG PICTURE',
    title: 'The changing future of education',
    description:
      'Exploring the ideas, institutions and opportunities shaping how people learn across the world.',
  },
  {
    number: '02',
    image: '/images/news/wallpapers/education-2.jpg',
    label: 'IN FOCUS',
    title: 'Learning in a rapidly changing world',
    description:
      'A closer look at the people, research and developments influencing modern education.',
  },
  {
    number: '03',
    image: '/images/news/wallpapers/education-3.jpg',
    label: 'THE EDUCATION FILE',
    title: 'Opening doors through knowledge',
    description:
      'From classrooms to research institutions, education continues to create opportunities for individuals and communities.',
  },
];

const editorialUnits = [
  {
    section: '01',
    heading: 'Universities & Higher Education',
    quote:
      'Universities do more than award qualifications; they help shape the people and ideas that influence society.',
    lead: {
      category: 'UNIVERSITIES',
      title: 'The changing landscape of higher education',
      summary:
        'A preview of the developments, institutions and learning opportunities influencing higher education.',
      image: '/images/news/wallpapers/education-1.jpg',
      slug: 'changing-landscape-higher-education',
    },
    stories: [
      {
        category: 'CAMPUS LIFE',
        title: 'How university experiences are changing for students',
        image: '/images/news/wallpapers/education-2.jpg',
        slug: 'university-experiences-students',
      },
      {
        category: 'HIGHER LEARNING',
        title: 'The role of universities in preparing future professionals',
        image: '/images/news/wallpapers/education-3.jpg',
        slug: 'universities-future-professionals',
      },
    ],
  },
  {
    section: '02',
    heading: 'Scholarships & Opportunities',
    quote:
      'Access to educational opportunities can change the direction of an individual life.',
    lead: {
      category: 'SCHOLARSHIPS',
      title: 'Understanding the opportunities available to students',
      summary:
        'A preview of scholarship programmes, funding opportunities and educational pathways for learners.',
      image: '/images/news/wallpapers/education-2.jpg',
      slug: 'educational-opportunities-students',
    },
    stories: [
      {
        category: 'STUDENT FUNDING',
        title: 'What students should understand about education funding',
        image: '/images/news/wallpapers/education-3.jpg',
        slug: 'understanding-education-funding',
      },
      {
        category: 'STUDY ABROAD',
        title: 'Exploring international study opportunities',
        image: '/images/news/wallpapers/education-1.jpg',
        slug: 'international-study-opportunities',
      },
    ],
  },
  {
    section: '03',
    heading: 'Academic Research & Discovery',
    quote:
      'Research turns curiosity into knowledge that can help answer society’s most important questions.',
    lead: {
      category: 'ACADEMIC RESEARCH',
      title: 'The importance of research in advancing knowledge',
      summary:
        'A preview of the research, discoveries and academic work contributing to new knowledge.',
      image: '/images/news/wallpapers/education-3.jpg',
      slug: 'research-advancing-knowledge',
    },
    stories: [
      {
        category: 'SCIENTIFIC STUDIES',
        title: 'How academic studies contribute to scientific progress',
        image: '/images/news/wallpapers/education-1.jpg',
        slug: 'academic-studies-scientific-progress',
      },
      {
        category: 'RESEARCH INSTITUTIONS',
        title: 'The role of research institutions in modern education',
        image: '/images/news/wallpapers/education-2.jpg',
        slug: 'research-institutions-modern-education',
      },
    ],
  },
  {
    section: '04',
    heading: 'Technology & Digital Learning',
    quote:
      'Technology can expand access to learning when it is supported by good teaching and meaningful resources.',
    lead: {
      category: 'DIGITAL EDUCATION',
      title: 'How technology is changing the learning experience',
      summary:
        'A preview of digital tools, online learning and the changing relationship between technology and education.',
      image: '/images/news/wallpapers/education-1.jpg',
      slug: 'technology-changing-learning-experience',
    },
    stories: [
      {
        category: 'ONLINE LEARNING',
        title: 'The opportunities and challenges of online education',
        image: '/images/news/wallpapers/education-2.jpg',
        slug: 'opportunities-online-education',
      },
      {
        category: 'EDTECH',
        title: 'How digital learning tools support students and teachers',
        image: '/images/news/wallpapers/education-3.jpg',
        slug: 'digital-tools-students-teachers',
      },
    ],
  },
  {
    section: '05',
    heading: 'Schools & Student Affairs',
    quote:
      'A strong learning environment recognises that student wellbeing matters alongside academic achievement.',
    lead: {
      category: 'STUDENT AFFAIRS',
      title: 'The issues influencing student life and education',
      summary:
        'A preview of student experiences, school environments and the issues affecting learners.',
      image: '/images/news/wallpapers/education-2.jpg',
      slug: 'issues-student-life-education',
    },
    stories: [
      {
        category: 'SCHOOL SYSTEMS',
        title: 'Understanding the challenges facing modern schools',
        image: '/images/news/wallpapers/education-3.jpg',
        slug: 'challenges-modern-schools',
      },
      {
        category: 'STUDENT WELLBEING',
        title: 'Why student support is important in education',
        image: '/images/news/wallpapers/education-1.jpg',
        slug: 'student-support-education',
      },
    ],
  },
  {
    section: '06',
    heading: 'Education, Skills & Society',
    quote:
      'Education is most powerful when knowledge can be applied to real opportunities and everyday life.',
    lead: {
      category: 'EDUCATION & SOCIETY',
      title: 'How education contributes to social and economic development',
      summary:
        'A preview of the relationship between education, skills development and the changing needs of society.',
      image: '/images/news/wallpapers/education-3.jpg',
      slug: 'education-social-economic-development',
    },
    stories: [
      {
        category: 'SKILLS DEVELOPMENT',
        title: 'The importance of developing skills for the future',
        image: '/images/news/wallpapers/education-1.jpg',
        slug: 'skills-development-future',
      },
      {
        category: 'GLOBAL EDUCATION',
        title: 'Why access to quality education remains important worldwide',
        image: '/images/news/wallpapers/education-2.jpg',
        slug: 'quality-education-worldwide',
      },
    ],
  },
];

function EducationImage({ src, alt, className = '' }) {
  return (
    <div className={`ng-tech-image ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
      <span className="ng-tech-image-fallback">
        NEWSGRID · EDUCATION
      </span>
    </div>
  );
}

function WallpaperFeature({ feature }) {
  return (
    <section
      className="ng-tech-wallpaper"
      style={{ backgroundImage: `url("${feature.image}")` }}
    >
      <div className="ng-tech-wallpaper-shade" />

      <div className="ng-tech-wallpaper-content">
        <span className="ng-tech-wallpaper-number">
          FEATURE {feature.number}
        </span>
        <span className="ng-tech-eyebrow">{feature.label}</span>
        <h2>{feature.title}</h2>
        <p>{feature.description}</p>
        <span className="ng-tech-wallpaper-note">
          NEWSGRID EDUCATION DESK
        </span>
      </div>
    </section>
  );
}

function LeadStory({ story }) {
  return (
    <article className="ng-tech-lead">
      <Link
        to={`/article/education/${story.slug}`}
        className="ng-tech-lead-link"
      >
        <EducationImage
          src={story.image}
          alt="Education editorial"
          className="ng-tech-lead-image"
        />

        <div className="ng-tech-lead-copy">
          <span className="ng-tech-eyebrow">{story.category}</span>
          <h3>{story.title}</h3>
          <p>{story.summary}</p>
          <span className="ng-tech-read-link">READ STORY ↗</span>
        </div>
      </Link>
    </article>
  );
}

function SupportingStory({ story }) {
  return (
    <article className="ng-tech-support-card">
      <Link
        to={`/article/education/${story.slug}`}
        className="ng-tech-support-link"
      >
        <EducationImage
          src={story.image}
          alt="Education editorial"
          className="ng-tech-support-image"
        />

        <div className="ng-tech-support-copy">
          <span className="ng-tech-eyebrow">{story.category}</span>
          <h3>{story.title}</h3>
          <span className="ng-tech-read-link">READ STORY ↗</span>
        </div>
      </Link>
    </article>
  );
}

function EditorialUnit({ unit }) {
  return (
    <section className="ng-tech-editorial-unit">
      <div className="ng-tech-section-heading">
        <span className="ng-tech-section-number">{unit.section}</span>
        <h2>{unit.heading}</h2>
        <span className="ng-tech-heading-rule" />
      </div>

      <LeadStory story={unit.lead} />

      <blockquote className="ng-tech-quote">
        <span className="ng-tech-quote-mark">“</span>
        <p>{unit.quote}</p>
        <cite>— NEWSGRID EDUCATION DESK</cite>
      </blockquote>

      <div className="ng-tech-support-grid">
        {unit.stories.map((story) => (
          <SupportingStory key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function EducationCategory() {
  return (
    <div className="ng-category-page ng-technology-page ng-education-page">
      <header className="ng-tech-masthead">
        <div className="ng-tech-masthead-top">
          <span>NEWSGRID</span>
          <span>UNIVERSITIES · SCHOLARSHIPS · RESEARCH · STUDENT AFFAIRS</span>
        </div>

        <div className="ng-tech-masthead-title">
          <span className="ng-tech-masthead-kicker">
            THE EDUCATION DESK
          </span>
          <h1>EDUCATION</h1>
          <p>
            Learning, academic research and the opportunities shaping the
            next generation.
          </p>
        </div>

        <div className="ng-tech-preview-label">
          CATEGORY LAYOUT PREVIEW · SAMPLE EDITORIAL CONTENT
        </div>
      </header>

      <main className="ng-tech-content">
        <WallpaperFeature feature={wallpaperFeatures[0]} />

        {editorialUnits.slice(0, 2).map((unit) => (
          <EditorialUnit key={unit.section} unit={unit} />
        ))}

        <WallpaperFeature feature={wallpaperFeatures[1]} />

        {editorialUnits.slice(2, 4).map((unit) => (
          <EditorialUnit key={unit.section} unit={unit} />
        ))}

        <WallpaperFeature feature={wallpaperFeatures[2]} />

        {editorialUnits.slice(4, 6).map((unit) => (
          <EditorialUnit key={unit.section} unit={unit} />
        ))}
      </main>

      <footer className="ng-tech-footer">
        <span className="ng-tech-footer-brand">
          NEWSGRID<span>.</span>
        </span>

        <p>Independent sections. One connected newsroom.</p>

        <div className="ng-tech-footer-links">
          <Link to="/">HOME</Link>
          <Link to="/category/entertainment">ENTERTAINMENT</Link>
          <Link to="/category/international">INTERNATIONAL</Link>
          <Link to="/category/technology">TECHNOLOGY</Link>
          <Link to="/category/health">HEALTH</Link>
        </div>

        <span className="ng-tech-footer-note">
          CONTACT INFORMATION TO BE ADDED
        </span>
      </footer>
    </div>
  );
}