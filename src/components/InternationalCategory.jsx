import React from 'react';
import { Link } from 'react-router-dom';
import '../css/technology-category.css';
import '../css/international-category.css';

const wallpaperFeatures = [
  {
    number: '01',
    image: '/images/news/wallpapers/international-1.jpg',
    label: 'THE BIG PICTURE',
    title: 'A world shaped by shared decisions',
    description:
      'Exploring the events, relationships and decisions connecting countries and communities across the globe.',
  },
  {
    number: '02',
    image: '/images/news/wallpapers/international-2.jpg',
    label: 'IN FOCUS',
    title: 'Understanding an interconnected world',
    description:
      'A closer look at the forces influencing international relations, trade, security and global cooperation.',
  },
  {
    number: '03',
    image: '/images/news/wallpapers/international-3.jpg',
    label: 'THE WORLD FILE',
    title: 'The stories connecting nations',
    description:
      'From regional developments to global challenges, events in one part of the world can have far-reaching effects.',
  },
];

const editorialUnits = [
  {
    section: '01',
    heading: 'World Affairs & Global Developments',
    quote:
      'Understanding the world means looking beyond individual events to the connections between them.',
    lead: {
      category: 'WORLD AFFAIRS',
      title: 'The developments shaping the international landscape',
      summary:
        'A preview of the political, economic and social developments influencing countries around the world.',
      image: '/images/news/wallpapers/international-1.jpg',
      slug: 'developments-international-landscape',
    },
    stories: [
      {
        category: 'GLOBAL DEVELOPMENTS',
        title: 'How international events influence regional priorities',
        image: '/images/news/wallpapers/international-2.jpg',
        slug: 'international-events-regional-priorities',
      },
      {
        category: 'WORLD NEWS',
        title: 'Understanding the connections behind global headlines',
        image: '/images/news/wallpapers/international-3.jpg',
        slug: 'connections-behind-global-headlines',
      },
    ],
  },
  {
    section: '02',
    heading: 'Diplomacy & International Relations',
    quote:
      'Diplomacy creates space for dialogue where differences might otherwise become barriers.',
    lead: {
      category: 'DIPLOMACY',
      title: 'The role of diplomacy in an increasingly connected world',
      summary:
        'A preview of diplomatic relationships, negotiations and the institutions supporting international dialogue.',
      image: '/images/news/wallpapers/international-2.jpg',
      slug: 'diplomacy-connected-world',
    },
    stories: [
      {
        category: 'FOREIGN POLICY',
        title: 'How foreign policy influences relationships between nations',
        image: '/images/news/wallpapers/international-3.jpg',
        slug: 'foreign-policy-national-relationships',
      },
      {
        category: 'INTERNATIONAL ORGANISATIONS',
        title: 'The role of global institutions in international cooperation',
        image: '/images/news/wallpapers/international-1.jpg',
        slug: 'global-institutions-international-cooperation',
      },
    ],
  },
  {
    section: '03',
    heading: 'Politics & Governance',
    quote:
      'Political decisions at home can influence relationships and outcomes far beyond national borders.',
    lead: {
      category: 'INTERNATIONAL POLITICS',
      title: 'How political developments influence the wider world',
      summary:
        'A preview of the political decisions, institutions and leadership issues shaping international affairs.',
      image: '/images/news/wallpapers/international-3.jpg',
      slug: 'political-developments-wider-world',
    },
    stories: [
      {
        category: 'GOVERNANCE',
        title: 'The importance of institutions in international stability',
        image: '/images/news/wallpapers/international-1.jpg',
        slug: 'institutions-international-stability',
      },
      {
        category: 'ELECTIONS',
        title: 'Why elections can matter beyond national boundaries',
        image: '/images/news/wallpapers/international-2.jpg',
        slug: 'elections-beyond-national-borders',
      },
    ],
  },
  {
    section: '04',
    heading: 'Global Economy & Trade',
    quote:
      'Trade connects economies, but it also connects the lives and livelihoods of people.',
    lead: {
      category: 'GLOBAL ECONOMY',
      title: 'The forces influencing the international economy',
      summary:
        'A preview of global markets, trade relationships and economic developments across regions.',
      image: '/images/news/wallpapers/international-1.jpg',
      slug: 'forces-international-economy',
    },
    stories: [
      {
        category: 'INTERNATIONAL TRADE',
        title: 'How trade relationships connect different economies',
        image: '/images/news/wallpapers/international-2.jpg',
        slug: 'trade-relationships-connect-economies',
      },
      {
        category: 'GLOBAL MARKETS',
        title: 'Understanding the links between international markets',
        image: '/images/news/wallpapers/international-3.jpg',
        slug: 'links-international-markets',
      },
    ],
  },
  {
    section: '05',
    heading: 'Security & International Cooperation',
    quote:
      'Shared challenges often require countries to work together beyond their borders.',
    lead: {
      category: 'GLOBAL SECURITY',
      title: 'Why international cooperation remains essential',
      summary:
        'A preview of the partnerships and shared approaches used to address international challenges.',
      image: '/images/news/wallpapers/international-2.jpg',
      slug: 'international-cooperation-essential',
    },
    stories: [
      {
        category: 'REGIONAL PARTNERSHIPS',
        title: 'The importance of cooperation between neighbouring countries',
        image: '/images/news/wallpapers/international-3.jpg',
        slug: 'cooperation-neighbouring-countries',
      },
      {
        category: 'GLOBAL CHALLENGES',
        title: 'How countries coordinate responses to shared challenges',
        image: '/images/news/wallpapers/international-1.jpg',
        slug: 'countries-coordinate-shared-challenges',
      },
    ],
  },
  {
    section: '06',
    heading: 'People, Culture & Society',
    quote:
      'International stories are ultimately about people, communities and the futures they share.',
    lead: {
      category: 'GLOBAL SOCIETY',
      title: 'The human stories behind international developments',
      summary:
        'A preview of the cultural, social and humanitarian issues connecting communities around the world.',
      image: '/images/news/wallpapers/international-3.jpg',
      slug: 'human-stories-international-developments',
    },
    stories: [
      {
        category: 'CULTURE',
        title: 'How cultural exchange builds connections across borders',
        image: '/images/news/wallpapers/international-1.jpg',
        slug: 'cultural-exchange-across-borders',
      },
      {
        category: 'HUMANITARIAN ISSUES',
        title: 'Why international attention matters during humanitarian crises',
        image: '/images/news/wallpapers/international-2.jpg',
        slug: 'international-attention-humanitarian-crises',
      },
    ],
  },
];

function InternationalImage({ src, alt, className = '' }) {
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
        NEWSGRID · INTERNATIONAL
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
          NEWSGRID INTERNATIONAL DESK
        </span>
      </div>
    </section>
  );
}

function LeadStory({ story }) {
  return (
    <article className="ng-tech-lead">
      <Link
        to={`/article/international/${story.slug}`}
        className="ng-tech-lead-link"
      >
        <InternationalImage
          src={story.image}
          alt="International news editorial"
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
        to={`/article/international/${story.slug}`}
        className="ng-tech-support-link"
      >
        <InternationalImage
          src={story.image}
          alt="International news editorial"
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
        <cite>— NEWSGRID INTERNATIONAL DESK</cite>
      </blockquote>

      <div className="ng-tech-support-grid">
        {unit.stories.map((story) => (
          <SupportingStory key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function InternationalCategory() {
  return (
    <div className="ng-category-page ng-technology-page ng-international-page">
      <header className="ng-tech-masthead">
        <div className="ng-tech-masthead-top">
          <span>NEWSGRID</span>
          <span>WORLD AFFAIRS · DIPLOMACY · GLOBAL DEVELOPMENTS</span>
        </div>

        <div className="ng-tech-masthead-title">
          <span className="ng-tech-masthead-kicker">
            THE INTERNATIONAL DESK
          </span>
          <h1>INTERNATIONAL</h1>
          <p>
            Global developments, international relations and the stories
            shaping our interconnected world.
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
          <Link to="/category/technology">TECHNOLOGY</Link>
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