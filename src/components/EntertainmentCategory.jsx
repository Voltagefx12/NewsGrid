import React from 'react';
import { Link } from 'react-router-dom';
import '../css/technology-category.css';
import '../css/entertainment-category.css';

const wallpaperFeatures = [
  {
    number: '01',
    image: '/images/news/wallpapers/entertainment-1.jpg',
    label: 'THE BIG PICTURE',
    title: 'The global influence of Korean entertainment',
    description:
      'From music and television to film and digital culture, Korean entertainment continues to reach audiences around the world.',
  },
  {
    number: '02',
    image: '/images/news/wallpapers/entertainment-2.jpg',
    label: 'IN FOCUS',
    title: 'Behind the changing world of K-entertainment',
    description:
      'A closer look at the artists, creative industries and cultural movements shaping the entertainment landscape.',
  },
  {
    number: '03',
    image: '/images/news/wallpapers/entertainment-3.jpg',
    label: 'THE CULTURE FILE',
    title: 'When music, stories and culture travel',
    description:
      'Korean popular culture has become a global conversation, connecting audiences through music, drama and storytelling.',
  },
];

const editorialUnits = [
  {
    section: '01',
    heading: 'K-Pop & Music',
    quote:
      'Music has a way of crossing borders long before people realise how far it has travelled.',
    lead: {
      category: 'K-POP',
      title: 'The evolving sound and global reach of Korean pop music',
      summary:
        'A preview of the artists, production trends and industry developments influencing K-pop.',
      image: '/images/news/wallpapers/entertainment-1.jpg',
      slug: 'evolving-sound-global-reach-kpop',
    },
    stories: [
      {
        category: 'MUSIC INDUSTRY',
        title: 'How music production is changing the K-pop landscape',
        image: '/images/news/wallpapers/entertainment-2.jpg',
        slug: 'music-production-kpop-landscape',
      },
      {
        category: 'GLOBAL FANDOM',
        title: 'The growing influence of international K-pop communities',
        image: '/images/news/wallpapers/entertainment-3.jpg',
        slug: 'international-kpop-communities',
      },
    ],
  },
  {
    section: '02',
    heading: 'K-Drama & Television',
    quote:
      'A compelling story can make a distant place feel familiar to viewers everywhere.',
    lead: {
      category: 'K-DRAMA',
      title: 'How Korean dramas continue to connect with global audiences',
      summary:
        'A preview of the storytelling, production and distribution trends shaping Korean television.',
      image: '/images/news/wallpapers/entertainment-2.jpg',
      slug: 'korean-dramas-global-audiences',
    },
    stories: [
      {
        category: 'TELEVISION',
        title: 'The changing expectations of international drama audiences',
        image: '/images/news/wallpapers/entertainment-3.jpg',
        slug: 'international-drama-audiences',
      },
      {
        category: 'STREAMING',
        title: 'How streaming platforms influence Korean television',
        image: '/images/news/wallpapers/entertainment-1.jpg',
        slug: 'streaming-platforms-korean-television',
      },
    ],
  },
  {
    section: '03',
    heading: 'Film & Cinema',
    quote:
      'Cinema gives creators the space to tell stories that stay with audiences.',
    lead: {
      category: 'KOREAN CINEMA',
      title: 'The creative direction of modern Korean cinema',
      summary:
        'A preview of the filmmakers, creative approaches and industry shifts influencing Korean film.',
      image: '/images/news/wallpapers/entertainment-3.jpg',
      slug: 'creative-direction-korean-cinema',
    },
    stories: [
      {
        category: 'FILM INDUSTRY',
        title: 'The business and creativity behind Korean film production',
        image: '/images/news/wallpapers/entertainment-1.jpg',
        slug: 'korean-film-production',
      },
      {
        category: 'INTERNATIONAL FILM',
        title: 'How Korean films reach audiences beyond South Korea',
        image: '/images/news/wallpapers/entertainment-2.jpg',
        slug: 'korean-films-international-audiences',
      },
    ],
  },
  {
    section: '04',
    heading: 'Celebrities & Artists',
    quote:
      'Public attention may create visibility, but creative work builds a lasting career.',
    lead: {
      category: 'CELEBRITY',
      title: 'The changing relationship between celebrities and audiences',
      summary:
        'A preview of the public image, professional work and media environment surrounding entertainment figures.',
      image: '/images/news/wallpapers/entertainment-1.jpg',
      slug: 'celebrities-and-audiences',
    },
    stories: [
      {
        category: 'ARTISTS',
        title: 'How performers build careers across music and acting',
        image: '/images/news/wallpapers/entertainment-2.jpg',
        slug: 'performers-music-and-acting',
      },
      {
        category: 'PUBLIC IMAGE',
        title: 'The influence of social media on celebrity culture',
        image: '/images/news/wallpapers/entertainment-3.jpg',
        slug: 'social-media-celebrity-culture',
      },
    ],
  },
  {
    section: '05',
    heading: 'Entertainment Business',
    quote:
      'Behind every successful production is an industry balancing creativity and business.',
    lead: {
      category: 'INDUSTRY',
      title: 'Inside the business shaping Korean entertainment',
      summary:
        'A preview of agencies, production companies and commercial forces influencing the industry.',
      image: '/images/news/wallpapers/entertainment-2.jpg',
      slug: 'business-korean-entertainment',
    },
    stories: [
      {
        category: 'ENTERTAINMENT AGENCIES',
        title: 'The role of talent agencies in the entertainment industry',
        image: '/images/news/wallpapers/entertainment-3.jpg',
        slug: 'talent-agencies-entertainment-industry',
      },
      {
        category: 'PRODUCTION',
        title: 'How entertainment projects move from planning to release',
        image: '/images/news/wallpapers/entertainment-1.jpg',
        slug: 'entertainment-project-production',
      },
    ],
  },
  {
    section: '06',
    heading: 'Korean Culture & Global Influence',
    quote:
      'Culture becomes global when people find something meaningful in its stories.',
    lead: {
      category: 'KOREAN CULTURE',
      title: 'How Korean popular culture influences global audiences',
      summary:
        'A preview of the cultural ideas and creative exports connecting Korea with the wider world.',
      image: '/images/news/wallpapers/entertainment-3.jpg',
      slug: 'korean-culture-global-audiences',
    },
    stories: [
      {
        category: 'CULTURE',
        title: 'The connection between Korean entertainment and cultural identity',
        image: '/images/news/wallpapers/entertainment-1.jpg',
        slug: 'korean-entertainment-cultural-identity',
      },
      {
        category: 'GLOBAL REACH',
        title: 'Why Korean entertainment continues to attract new audiences',
        image: '/images/news/wallpapers/entertainment-2.jpg',
        slug: 'korean-entertainment-new-audiences',
      },
    ],
  },
];

function EntertainmentImage({ src, alt, className = '' }) {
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
        NEWSGRID · KOREAN ENTERTAINMENT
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
          NEWSGRID ENTERTAINMENT DESK
        </span>
      </div>
    </section>
  );
}

function LeadStory({ story }) {
  return (
    <article className="ng-tech-lead">
      <Link
        to={`/article/entertainment/${story.slug}`}
        className="ng-tech-lead-link"
      >
        <EntertainmentImage
          src={story.image}
          alt="Korean entertainment editorial"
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
        to={`/article/entertainment/${story.slug}`}
        className="ng-tech-support-link"
      >
        <EntertainmentImage
          src={story.image}
          alt="Korean entertainment editorial"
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
        <cite>— NEWSGRID ENTERTAINMENT DESK</cite>
      </blockquote>

      <div className="ng-tech-support-grid">
        {unit.stories.map((story) => (
          <SupportingStory key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function EntertainmentCategory() {
  return (
    <div className="ng-category-page ng-technology-page ng-entertainment-page">
      <header className="ng-tech-masthead">
        <div className="ng-tech-masthead-top">
          <span>NEWSGRID</span>
          <span>K-POP · K-DRAMA · CELEBRITY · INDUSTRY</span>
        </div>

        <div className="ng-tech-masthead-title">
          <span className="ng-tech-masthead-kicker">
            THE KOREAN ENTERTAINMENT DESK
          </span>
          <h1>K-ENTERTAINMENT</h1>
          <p>
            The artists, stories and creative industries connecting Korean
            entertainment with the world.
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
          <Link to="/category/technology">TECHNOLOGY</Link>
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