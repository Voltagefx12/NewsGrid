import React from 'react';
import { Link } from 'react-router-dom';
import '../css/technology-category.css';
import '../css/health-category.css';

const wallpaperFeatures = [
  {
    number: '01',
    image: '/images/news/wallpapers/health-1.jpg',
    label: 'THE BIG PICTURE',
    title: 'Understanding the future of human health',
    description:
      'Exploring the research, medical developments and public health priorities shaping healthier communities.',
  },
  {
    number: '02',
    image: '/images/news/wallpapers/health-2.jpg',
    label: 'IN FOCUS',
    title: 'The science behind better healthcare',
    description:
      'A closer look at the people, discoveries and systems influencing modern medicine.',
  },
  {
    number: '03',
    image: '/images/news/wallpapers/health-3.jpg',
    label: 'THE HEALTH FILE',
    title: 'Building a healthier future',
    description:
      'From prevention to innovation, health remains central to the wellbeing of individuals and societies.',
  },
];

const editorialUnits = [
  {
    section: '01',
    heading: 'Medical Research & Discovery',
    quote:
      'Every meaningful medical breakthrough begins with the pursuit of better answers.',
    lead: {
      category: 'MEDICAL RESEARCH',
      title: 'How medical research is shaping the future of healthcare',
      summary:
        'A preview of the research and scientific developments influencing the future of medicine.',
      image: '/images/news/wallpapers/health-1.jpg',
      slug: 'medical-research-future-healthcare',
    },
    stories: [
      {
        category: 'BIOTECHNOLOGY',
        title: 'The growing role of biotechnology in modern medicine',
        image: '/images/news/wallpapers/health-2.jpg',
        slug: 'biotechnology-modern-medicine',
      },
      {
        category: 'MEDICAL INNOVATION',
        title: 'How new medical tools are supporting patient care',
        image: '/images/news/wallpapers/health-3.jpg',
        slug: 'medical-tools-patient-care',
      },
    ],
  },
  {
    section: '02',
    heading: 'Public Health & Communities',
    quote:
      'Strong public health systems help communities prepare, respond and recover.',
    lead: {
      category: 'PUBLIC HEALTH',
      title: 'Why public health remains a priority for communities',
      summary:
        'A preview of the policies, services and initiatives that influence community health.',
      image: '/images/news/wallpapers/health-2.jpg',
      slug: 'public-health-community-priorities',
    },
    stories: [
      {
        category: 'HEALTHCARE ACCESS',
        title: 'Understanding the importance of accessible healthcare',
        image: '/images/news/wallpapers/health-3.jpg',
        slug: 'accessible-healthcare-importance',
      },
      {
        category: 'HEALTH POLICY',
        title: 'How health policies influence everyday wellbeing',
        image: '/images/news/wallpapers/health-1.jpg',
        slug: 'health-policies-everyday-wellbeing',
      },
    ],
  },
  {
    section: '03',
    heading: 'Medicine & Treatment',
    quote:
      'Good healthcare combines sound evidence, skilled professionals and patient-centred care.',
    lead: {
      category: 'MEDICINE',
      title: 'The changing landscape of modern medical treatment',
      summary:
        'A preview of developments in treatment approaches, clinical practice and patient support.',
      image: '/images/news/wallpapers/health-3.jpg',
      slug: 'modern-medical-treatment',
    },
    stories: [
      {
        category: 'CLINICAL CARE',
        title: 'The role of clinical research in improving treatment',
        image: '/images/news/wallpapers/health-1.jpg',
        slug: 'clinical-research-treatment',
      },
      {
        category: 'PHARMACEUTICALS',
        title: 'How medicine development moves from research to patients',
        image: '/images/news/wallpapers/health-2.jpg',
        slug: 'medicine-development-research-to-patients',
      },
    ],
  },
  {
    section: '04',
    heading: 'Wellness & Prevention',
    quote:
      'Prevention and informed choices are important parts of long-term wellbeing.',
    lead: {
      category: 'WELLNESS',
      title: 'Why preventive healthcare deserves greater attention',
      summary:
        'A preview of the role prevention, health education and early care play in wellbeing.',
      image: '/images/news/wallpapers/health-1.jpg',
      slug: 'preventive-healthcare-attention',
    },
    stories: [
      {
        category: 'HEALTH EDUCATION',
        title: 'The importance of reliable health information',
        image: '/images/news/wallpapers/health-2.jpg',
        slug: 'reliable-health-information',
      },
      {
        category: 'LIFESTYLE',
        title: 'Understanding the connection between daily habits and health',
        image: '/images/news/wallpapers/health-3.jpg',
        slug: 'daily-habits-and-health',
      },
    ],
  },
  {
    section: '05',
    heading: 'Global Health & Medicine',
    quote:
      'Health challenges cross borders, making cooperation and shared knowledge essential.',
    lead: {
      category: 'GLOBAL HEALTH',
      title: 'The international effort to improve health outcomes',
      summary:
        'A preview of global health priorities and the cooperation behind public health initiatives.',
      image: '/images/news/wallpapers/health-2.jpg',
      slug: 'international-health-outcomes',
    },
    stories: [
      {
        category: 'HEALTH SYSTEMS',
        title: 'What makes a healthcare system resilient',
        image: '/images/news/wallpapers/health-3.jpg',
        slug: 'resilient-healthcare-systems',
      },
      {
        category: 'HEALTH ORGANISATIONS',
        title: 'The role of international cooperation in healthcare',
        image: '/images/news/wallpapers/health-1.jpg',
        slug: 'international-cooperation-healthcare',
      },
    ],
  },
  {
    section: '06',
    heading: 'Health & Society',
    quote:
      'A healthier society depends on informed people and systems that support them.',
    lead: {
      category: 'HEALTH & SOCIETY',
      title: 'How health issues influence modern society',
      summary:
        'A preview of the relationship between health, education, the economy and social development.',
      image: '/images/news/wallpapers/health-3.jpg',
      slug: 'health-issues-modern-society',
    },
    stories: [
      {
        category: 'HEALTH TECHNOLOGY',
        title: 'How digital tools are changing healthcare services',
        image: '/images/news/wallpapers/health-1.jpg',
        slug: 'digital-tools-healthcare-services',
      },
      {
        category: 'HEALTH AWARENESS',
        title: 'Why health awareness matters in everyday life',
        image: '/images/news/wallpapers/health-2.jpg',
        slug: 'health-awareness-everyday-life',
      },
    ],
  },
];

function HealthImage({ src, alt, className = '' }) {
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
      <span className="ng-tech-image-fallback">NEWSGRID · HEALTH</span>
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
          NEWSGRID HEALTH DESK
        </span>
      </div>
    </section>
  );
}

function LeadStory({ story }) {
  return (
    <article className="ng-tech-lead">
      <Link
        to={`/article/health/${story.slug}`}
        className="ng-tech-lead-link"
      >
        <HealthImage
          src={story.image}
          alt="Health editorial"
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
        to={`/article/health/${story.slug}`}
        className="ng-tech-support-link"
      >
        <HealthImage
          src={story.image}
          alt="Health editorial"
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
        <cite>— NEWSGRID HEALTH DESK</cite>
      </blockquote>

      <div className="ng-tech-support-grid">
        {unit.stories.map((story) => (
          <SupportingStory key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function HealthCategory() {
  return (
    <div className="ng-category-page ng-technology-page ng-health-page">
      <header className="ng-tech-masthead">
        <div className="ng-tech-masthead-top">
          <span>NEWSGRID</span>
          <span>HEALTH · MEDICINE · WELLNESS</span>
        </div>

        <div className="ng-tech-masthead-title">
          <span className="ng-tech-masthead-kicker">
            THE HEALTH DESK
          </span>
          <h1>HEALTH</h1>
          <p>
            Health research, medical developments and the issues affecting
            wellbeing around the world.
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
          <Link to="/category/education">EDUCATION</Link>
        </div>

        <span className="ng-tech-footer-note">
          CONTACT INFORMATION TO BE ADDED
        </span>
      </footer>
    </div>
  );
}