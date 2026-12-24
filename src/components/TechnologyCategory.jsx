import React from 'react';
import { Link } from 'react-router-dom';
import '../css/technology-category.css';

const wallpaperFeatures = [
  {
    number: '01',
    image: '/images/news/wallpapers/technology-1.jpg',
    label: 'THE BIG PICTURE',
    title: 'The technology shaping tomorrow',
    description:
      'A closer look at the ideas, discoveries and digital shifts changing the way people live and work.',
  },
  {
    number: '02',
    image: '/images/news/wallpapers/technology-2.jpg',
    label: 'IN FOCUS',
    title: 'Inside the next digital frontier',
    description:
      'Exploring the systems and innovations influencing the future of the connected world.',
  },
  {
    number: '03',
    image: '/images/news/wallpapers/technology-3.jpg',
    label: 'THE FUTURE FILE',
    title: 'Where innovation meets everyday life',
    description:
      'Technology is no longer just an industry. It is becoming part of almost every aspect of modern life.',
  },
];

const editorialUnits = [
  {
    section: '01',
    heading: 'Technology & Innovation',
    quote:
      'The next breakthrough often begins with a question that has not yet been asked.',
    lead: {
      category: 'INNOVATION',
      title: 'How new ideas are changing the technology landscape',
      summary:
        'A preview of the developments and emerging ideas influencing the technology sector.',
      image: '/images/news/wallpapers/technology-1.jpg',
      slug: 'technology-innovation-landscape',
    },
    stories: [
      {
        category: 'ARTIFICIAL INTELLIGENCE',
        title: 'The growing role of AI in everyday digital tools',
        image: '/images/news/wallpapers/technology-2.jpg',
        slug: 'ai-everyday-digital-tools',
      },
      {
        category: 'DIGITAL FUTURE',
        title: 'What the next generation of connected devices could bring',
        image: '/images/news/wallpapers/technology-3.jpg',
        slug: 'next-generation-connected-devices',
      },
    ],
  },
  {
    section: '02',
    heading: 'Business & The Digital Economy',
    quote:
      'Technology changes not only what businesses build, but how they operate.',
    lead: {
      category: 'TECH BUSINESS',
      title: 'The digital economy and the changing world of business',
      summary:
        'A preview of the technologies transforming modern business and digital commerce.',
      image: '/images/news/wallpapers/technology-2.jpg',
      slug: 'digital-economy-changing-business',
    },
    stories: [
      {
        category: 'STARTUPS',
        title: 'Why emerging technology companies are attracting attention',
        image: '/images/news/wallpapers/technology-3.jpg',
        slug: 'emerging-technology-companies',
      },
      {
        category: 'FINTECH',
        title: 'How digital payments are reshaping financial services',
        image: '/images/news/wallpapers/technology-1.jpg',
        slug: 'digital-payments-financial-services',
      },
    ],
  },
  {
    section: '03',
    heading: 'Science & Discovery',
    quote:
      'Discovery moves forward when research is matched with the courage to experiment.',
    lead: {
      category: 'RESEARCH',
      title: 'The scientific ideas pushing technology forward',
      summary:
        'A preview of research areas with the potential to influence future technologies.',
      image: '/images/news/wallpapers/technology-3.jpg',
      slug: 'scientific-ideas-technology',
    },
    stories: [
      {
        category: 'ROBOTICS',
        title: 'The expanding possibilities of modern robotics',
        image: '/images/news/wallpapers/technology-1.jpg',
        slug: 'possibilities-modern-robotics',
      },
      {
        category: 'SPACE TECHNOLOGY',
        title: 'The tools helping researchers explore beyond Earth',
        image: '/images/news/wallpapers/technology-2.jpg',
        slug: 'tools-space-exploration',
      },
    ],
  },
  {
    section: '04',
    heading: 'Cybersecurity & Privacy',
    quote:
      'A connected world needs trust, security and responsible technology.',
    lead: {
      category: 'CYBERSECURITY',
      title: 'Why digital security remains central to modern life',
      summary:
        'A preview of the challenges and practices shaping online safety and data protection.',
      image: '/images/news/wallpapers/technology-1.jpg',
      slug: 'digital-security-modern-life',
    },
    stories: [
      {
        category: 'ONLINE PRIVACY',
        title: 'Understanding the value of personal data protection',
        image: '/images/news/wallpapers/technology-2.jpg',
        slug: 'personal-data-protection',
      },
      {
        category: 'SECURITY',
        title: 'The changing approaches to protecting digital systems',
        image: '/images/news/wallpapers/technology-3.jpg',
        slug: 'protecting-digital-systems',
      },
    ],
  },
  {
    section: '05',
    heading: 'Gadgets & Consumer Technology',
    quote:
      'The most useful technology is the kind that makes complex things feel simple.',
    lead: {
      category: 'GADGETS',
      title: 'How consumer technology continues to evolve',
      summary:
        'A preview of the devices and features influencing how people interact with technology.',
      image: '/images/news/wallpapers/technology-2.jpg',
      slug: 'consumer-technology-evolves',
    },
    stories: [
      {
        category: 'MOBILE',
        title: 'The changing expectations surrounding modern smartphones',
        image: '/images/news/wallpapers/technology-3.jpg',
        slug: 'modern-smartphone-expectations',
      },
      {
        category: 'COMPUTING',
        title: 'What users expect from the next wave of personal computers',
        image: '/images/news/wallpapers/technology-1.jpg',
        slug: 'next-wave-personal-computers',
      },
    ],
  },
  {
    section: '06',
    heading: 'Technology & Society',
    quote:
      'Progress matters most when innovation improves lives and expands opportunity.',
    lead: {
      category: 'TECH & SOCIETY',
      title: 'The relationship between technology and modern society',
      summary:
        'A preview of the ways digital systems influence education, communication and public life.',
      image: '/images/news/wallpapers/technology-3.jpg',
      slug: 'technology-modern-society',
    },
    stories: [
      {
        category: 'DIGITAL EDUCATION',
        title: 'How digital tools are changing access to learning',
        image: '/images/news/wallpapers/technology-1.jpg',
        slug: 'digital-tools-access-to-learning',
      },
      {
        category: 'CONNECTIVITY',
        title: 'Why internet access remains an important development issue',
        image: '/images/news/wallpapers/technology-2.jpg',
        slug: 'internet-access-development',
      },
    ],
  },
];

function TechnologyImage({ src, alt, className = '' }) {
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
      <span className="ng-tech-image-fallback">NEWSGRID · TECHNOLOGY</span>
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
          NEWSGRID TECHNOLOGY DESK
        </span>
      </div>
    </section>
  );
}

function LeadStory({ story, section }) {
  return (
    <article className="ng-tech-lead">
      <Link
        to={`/article/technology/${story.slug}`}
        className="ng-tech-lead-link"
      >
        <TechnologyImage
          src={story.image}
          alt="Technology editorial"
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
        to={`/article/technology/${story.slug}`}
        className="ng-tech-support-link"
      >
        <TechnologyImage
          src={story.image}
          alt="Technology editorial"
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

      <LeadStory story={unit.lead} section={unit.section} />

      <blockquote className="ng-tech-quote">
        <span className="ng-tech-quote-mark">“</span>
        <p>{unit.quote}</p>
        <cite>— NEWSGRID TECHNOLOGY DESK</cite>
      </blockquote>

      <div className="ng-tech-support-grid">
        {unit.stories.map((story) => (
          <SupportingStory key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function TechnologyCategory() {
  return (
    <div className="ng-category-page ng-technology-page">
      <header className="ng-tech-masthead">
        <div className="ng-tech-masthead-top">
          <span>NEWSGRID</span>
          <span>TECHNOLOGY · INNOVATION · DIGITAL CULTURE</span>
        </div>

        <div className="ng-tech-masthead-title">
          <span className="ng-tech-masthead-kicker">
            THE TECHNOLOGY DESK
          </span>
          <h1>TECHNOLOGY</h1>
          <p>
            The ideas, discoveries and digital developments shaping our world.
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

        <p>
          Independent sections. One connected newsroom.
        </p>

        <div className="ng-tech-footer-links">
          <Link to="/">HOME</Link>
          <Link to="/category/entertainment">ENTERTAINMENT</Link>
          <Link to="/category/international">INTERNATIONAL</Link>
          <Link to="/category/health">HEALTH</Link>
          <Link to="/category/education">EDUCATION</Link>
        </div>

        <span className="ng-tech-footer-note">
          CONTACT INFORMATION TO BE ADDED
        </span>
      </footer>
    </div>
  );
}