
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/live-category-feed.css';

const PREVIEW_LIMIT = 1000;

const permanentArticle = {
  title: 'Park Hyung-sik’s Agency Dispute Escalates: Former Agency P&Studio Reportedly Demands $2 Million as Actor Seeks Legal Freedom to Join RÊVE',
  opening: 'SEOUL, SOUTH KOREA — A legal dispute involving South Korean actor Park Hyung-sik has intensified following his decision to end his professional relationship with his former management agency, P&Studio, and move forward with a new management company, RÊVE.',
  sections: [
    {
      type: 'text',
      text: 'Tensions escalated after P&Studio allegedly refused to release the actor from his existing exclusive management agreement without payment of approximately $2 million (approximately ₩2.9 billion).',
    },
    {
      type: 'text',
      text: 'Despite Park Hyung-sik’s reported decision to move on and establish a new professional relationship with RÊVE, P&Studio allegedly continues to exercise control over aspects of his professional activities, including his official social media accounts, business communications, advertising arrangements and entertainment schedules.',
    },
    {
      type: 'heading',
      kicker: 'THE REPRESENTATION',
      text: 'PARK HYUNG-SIK APPOINTS LEGAL REPRESENTATION',
    },
    {
      type: 'text',
      text: 'In response to the escalating disagreement, Park Hyung-sik has appointed attorney Kang Min jae, a senior litigation lawyer at Minjae & Associates, to represent him in the dispute.',
    },
    {
      type: 'text',
      text: 'His legal team is reportedly preparing to challenge the former agency’s demand and seek a formal determination of the actor’s contractual rights.',
    },
    {
      type: 'quote',
      text: 'We believe our client has the right to make independent decisions concerning his professional future. The contractual claims being presented by the former agency will be carefully examined, and we intend to pursue all appropriate legal remedies to protect our client’s rights and interests.',
      attribution: '— Attorney Kang Min jae',
    },
    {
      type: 'image',
      src: '/images/news/park-hyung-sik-legal.jpg',
      alt: 'Park Hyung-sik photograph',
    },
    {
      type: 'heading',
      kicker: 'THE COURT',
      text: 'LEGAL ACTION AT THE SEOUL CENTRAL DISTRICT COURT',
    },
    {
      type: 'text',
      text: 'The dispute is now heading towards a potential legal battle at the Seoul Central District Court, one of South Korea’s major courts.',
    },
    {
      type: 'text',
      text: 'Park Hyung-sik’s legal team intends to seek clarification regarding the validity of the existing exclusive management agreement, the disputed $2 million termination demand and the former agency’s continued control over his professional accounts.',
    },
    {
      type: 'image',
      src: '/images/news/court-building.jpg',
      alt: 'Court building',
    },
    {
      type: 'text',
      text: 'The actor’s legal representatives may also seek provisional court measures to prevent further interference with his professional activities while the contractual dispute is being resolved.',
    },
    {
      type: 'heading',
      kicker: 'THE FORMER AGENCY',
      text: 'P&STUDIO’S POSITION',
    },
    {
      type: 'text',
      text: 'P&Studio maintains that the existing contract remains legally binding and that the financial demand is supported by the agreement previously signed by both parties.',
    },
    {
      type: 'text',
      text: 'The former agency may argue that Park Hyung-sik cannot transfer his professional management to another company without first resolving his contractual obligations.',
    },
    {
      type: 'heading',
      kicker: 'THE PROPOSED TRANSITION',
      text: 'RÊVE AWAITS LEGAL CLARIFICATION',
    },
    {
      type: 'text',
      text: 'RÊVE, the actor’s proposed new management company, is reportedly prepared to oversee his future entertainment activities once the contractual disagreement is resolved.',
    },
    {
      type: 'text',
      text: 'However, the uncertainty surrounding the former agency’s management rights and control over official accounts could complicate the transition.',
    },
    {
      type: 'image',
      src: '/images/news/korean-justice.jpg',
      alt: 'South Korean flag and judicial gavel',
    },
    {
      type: 'heading',
      kicker: 'WHAT COMES NEXT?',
      text: 'WHAT HAPPENS NEXT?',
    },
    {
      type: 'text',
      text: 'The central questions remain:',
    },
    {
      type: 'list',
      items: [
        'Will Park Hyung-sik be required to pay the alleged $2 million?',
        'Can P&Studio legally continue controlling his official accounts?',
        'Will the Seoul Central District Court recognise the termination of his former management agreement?',
        'Can RÊVE officially assume responsibility for his career while the contractual dispute remains unresolved?',
      ],
    },
    {
      type: 'text',
      text: 'For now, the legal battle represents a major turning point in the actor’s professional journey, with the final outcome depending on the contractual evidence and decisions of the court.',
    },
  ],
};

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getArticlePath(article, category) {
  const slug = article.slug || slugify(article.title || 'news-story');
  return `/article/${category}/${slug}`;
}

function formatDate(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Seoul',
  }).format(date);
}

function getKoreanDate() {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Seoul',
  }).format(new Date());
}
function decodeText(value = '') {
  return String(value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

function cleanContent(content = '') {
  return decodeText(
    String(content)
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  );
}

function getParagraphs(content) {
  if (!content) return [];

  return cleanContent(content)
    .split(/\n+/)
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function getFirstSentence(text = '') {
  const value = decodeText(text).replace(/\s+/g, ' ').trim();
  if (!value) return '';

  const match = value.match(/^.*?[.!?](?=\s|$)/);
  return match ? match[0].trim() : value;
}

function extractArticles(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.articles)) return payload.articles;
  if (Array.isArray(payload?.data?.articles)) return payload.data.articles;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function getSourceName(article) {
  if (typeof article?.source === 'string') return article.source;
  return article?.source?.name || 'NEWSGRID';
}

function getArticleImages(article) {
  const images = [];

  if (article.image) {
    images.push({
      src: article.image,
      caption: article.imageCaption || '',
      headline: '',
      paragraphIndex: null,
    });
  }

  if (Array.isArray(article.images)) {
    article.images.forEach((image) => {
      const src = typeof image === 'string'
        ? image
        : image?.url || image?.src;

      if (!src || images.some((item) => item.src === src)) return;

      images.push({
        src,
        caption: typeof image === 'object' ? image.caption || '' : '',
        headline: typeof image === 'object'
          ? image.headline || image.title || ''
          : '',
        paragraphIndex: typeof image === 'object' &&
          Number.isInteger(image.paragraphIndex)
          ? image.paragraphIndex
          : null,
      });
    });
  }

  return images;
}

function StoryImage({ src, alt, category }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt || ''}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="ng-image-placeholder">
      <span className="ng-image-placeholder-mark">N.</span>
      <span>{String(category || 'NEWS').toUpperCase()} DESK</span>
    </div>
  );
}

function ArticleInlineImage({ image, article, category }) {
  return (
    <figure className="ng-live-inline-image">
      <StoryImage
        src={image.src}
        alt={image.caption || article.title}
        category={category}
      />
    </figure>
  );
}

function buildArticleBlocks(paragraphs, images) {
  const blocks = [];

  if (!paragraphs.length) {
    images.forEach((image) => blocks.push({ type: 'image', image }));
    return blocks;
  }

  const remainingImages = [...images];
  const leadImage = remainingImages.shift();

  const firstParagraph = paragraphs[0];
  const openingSentence = getFirstSentence(firstParagraph);

  if (openingSentence) {
    const remainder = firstParagraph.slice(openingSentence.length).trim();

    blocks.push({ type: 'text', text: openingSentence });

    if (leadImage) blocks.push({ type: 'image', image: leadImage });

    if (remainder) blocks.push({ type: 'text', text: remainder });
  } else {
    blocks.push({ type: 'text', text: firstParagraph });
    if (leadImage) blocks.push({ type: 'image', image: leadImage });
  }

  paragraphs.slice(1).forEach((paragraph, index) => {
    blocks.push({
      type: 'text',
      text: paragraph,
      paragraphIndex: index + 1,
    });

    const matchingImages = remainingImages.filter((image) => {
      if (image.paragraphIndex === index + 1) return true;

      return image.headline &&
        paragraph.toLowerCase().includes(image.headline.toLowerCase());
    });

    matchingImages.forEach((image) => {
      blocks.push({ type: 'image', image });
      remainingImages.splice(remainingImages.indexOf(image), 1);
    });

    const unassignedIndex = remainingImages.findIndex(
      (image) => image.paragraphIndex === null && !image.headline
    );

    if (unassignedIndex !== -1) {
      const [image] = remainingImages.splice(unassignedIndex, 1);
      blocks.push({ type: 'image', image });
    }
  });

  remainingImages.forEach((image) => blocks.push({ type: 'image', image }));

  return blocks;
}

function getTextLength(blocks) {
  return blocks.reduce(
    (total, block) => total + (block.type === 'text' ? block.text.length : 0),
    0
  );
}

function getVisibleBlocks(blocks, expanded) {
  if (expanded) return blocks;

  let remaining = PREVIEW_LIMIT;
  const visible = [];

  for (const block of blocks) {
    if (block.type === 'image') {
      if (remaining > 0) visible.push(block);
      continue;
    }

    if (remaining <= 0) break;

    if (block.text.length <= remaining) {
      visible.push(block);
      remaining -= block.text.length;
    } else {
      const preview = block.text.slice(0, remaining);
      const lastSpace = preview.lastIndexOf(' ');
      const shortened = lastSpace > 0 ? preview.slice(0, lastSpace) : preview;

      visible.push({ ...block, text: `${shortened.trim()}…` });
      break;
    }
  }

  return visible;
}

function PresentationTicker() {
  const [date, setDate] = useState(getKoreanDate);

  useEffect(() => {
    const updateDate = () => setDate(getKoreanDate());
  const timer = window.setInterval(updateDate, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="ng-permanent-presentation-ticker">
      <div className="ng-permanent-ticker-track">
        <span>
          ACADEMIC PRESENTATION · FICTIONAL SCENARIO
          <span className="ng-permanent-ticker-date">{date}</span>
        </span>
        <span aria-hidden="true">
          ACADEMIC PRESENTATION · FICTIONAL SCENARIO
          <span className="ng-permanent-ticker-date">{date}</span>
        </span>
      </div>
    </div>
  );
}

function PermanentEntertainmentArticle({ image }) {
  const [expanded, setExpanded] = useState(false);

  const blocks = useMemo(() => {
    const result = [
      { type: 'text', text: permanentArticle.opening },
      ...permanentArticle.sections,
    ];

    return result;
  }, []);

  const visibleBlocks = useMemo(() => {
    if (expanded) return blocks;

    let remaining = PREVIEW_LIMIT;
    const visible = [];

    for (const block of blocks) {
      const textLength = block.type === 'list'
        ? block.items.join(' ').length
        : block.text?.length || 0;

      if (remaining <= 0) break;

      if (textLength === 0) {
        visible.push(block);
        continue;
      }

      if (textLength <= remaining) {
        visible.push(block);
        remaining -= textLength;
      } else {
        if (block.type === 'text') {
          const preview = block.text.slice(0, remaining);
          const lastSpace = preview.lastIndexOf(' ');
          visible.push({
            ...block,
            text: `${(lastSpace > 0 ? preview.slice(0, lastSpace) : preview).trim()}…`,
          });
        }
        break;
      }
    }

    return visible;
  }, [blocks, expanded]);

  const totalLength = blocks.reduce(
    (total, block) => total + (
      block.type === 'list'
        ? block.items.join(' ').length
        : block.text?.length || 0
    ),
    0
  );

  return (
    <article className="ng-live-wallpaper-article ng-permanent-entertainment-article">
      <div className="ng-live-home-wallpaper">
        {image && (
          <img
            className="ng-live-wallpaper-image"
            src={image}
            alt="Rotating Korean entertainment editorial wallpaper"
            loading="eager"
          />
        )}

        <div className="ng-live-wallpaper-shade" />

        <div className="ng-live-wallpaper-heading">
          <PresentationTicker />

          <span className="ng-live-wallpaper-kicker">
            KOREAN ENTERTAINMENT · FEATURED REPORT
          </span>

          <h2>{permanentArticle.title}</h2>

          <p>{getFirstSentence(permanentArticle.opening)}</p>

          <span className="ng-live-wallpaper-source">
            SEOUL, SOUTH KOREA · NEWSGRID EDITORIAL
          </span>
        </div>
      </div>

      <div className="ng-live-wallpaper-body ng-permanent-article-body">
        {visibleBlocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <section className="ng-permanent-article-section" key={index}>
                <span className="ng-permanent-section-kicker">{block.kicker}</span>
                <h2>{block.text}</h2>
              </section>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote className="ng-permanent-article-quote" key={index}>
                <span className="ng-tech-quote-mark">“</span>
                <p>{block.text}</p>
                <cite>{block.attribution}</cite>
              </blockquote>
            );
          }

          if (block.type === 'image') {
            return (
              <figure className="ng-live-inline-image" key={index}>
                <StoryImage
                  src={block.src}
                  alt={block.alt}
                  category="entertainment"
                />
              </figure>
            );
          }

          if (block.type === 'list') {
            return (
              <ul className="ng-question-list" key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );
          }

          return <p key={index}>{block.text}</p>;
        })}

        {totalLength > PREVIEW_LIMIT && (
          <button
            type="button"
            className="ng-live-read-more"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
          >
            {expanded ? 'SHOW LESS ↑' : 'READ MORE ↓'}
          </button>
        )}
      </div>
    </article>
  );
}

function WallpaperArticle({ article, image, category, categoryName, position }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
  }, [article]);

  if (!article) return null;

  const articleContent =
    article.content || article.body || article.text || article.description || '';

  const paragraphs = getParagraphs(articleContent);
  const firstSentence = getFirstSentence(
    article.description || paragraphs[0] || articleContent
  );

  const articleBlocks = buildArticleBlocks(
    paragraphs,
    getArticleImages(article)
  );

  const visibleBlocks = getVisibleBlocks(articleBlocks, expanded);
  const hasMore = getTextLength(articleBlocks) > PREVIEW_LIMIT;

  return (
    <article className="ng-live-wallpaper-article">
      <div className="ng-live-home-wallpaper">
        {image && (
          <img
            className="ng-live-wallpaper-image"
            src={image}
            alt=""
            loading={position === 0 ? 'eager' : 'lazy'}
          />
        )}

        <div className="ng-live-wallpaper-shade" />

        <div className="ng-live-wallpaper-heading">
          <span className="ng-live-wallpaper-kicker">
            {categoryName} · FEATURED REPORT
          </span>

          <h2>{article.title}</h2>

          {firstSentence && <p>{firstSentence}</p>}

          <span className="ng-live-wallpaper-source">
            {getSourceName(article)}
            {article.publishedAt && ` · ${formatDate(article.publishedAt)}`}
          </span>
        </div>
      </div>

      <div className="ng-live-wallpaper-body">
        {visibleBlocks.length > 0 ? visibleBlocks.map((block, index) => (
          block.type === 'image' ? (
            <ArticleInlineImage
              key={`image-${index}`}
              image={block.image}
              article={article}
              category={category}
            />
          ) : (
            <p key={`paragraph-${index}`}>{block.text}</p>
          )
        )) : (
          <p className="ng-live-no-content">
            The source has not supplied the full article text.
          </p>
        )}

        {hasMore && (
          <button
            type="button"
            className="ng-live-read-more"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
          >
            {expanded ? 'SHOW LESS ↑' : 'READ MORE ↓'}
          </button>
        )}

        <div className="ng-live-wallpaper-credit">
          <span>
            {getSourceName(article)}
            {article.publishedAt && ` · ${formatDate(article.publishedAt)}`}
          </span>
        </div>
      </div>
    </article>
  );
}

function LeadStoryCard({ article, category }) {
  if (!article) return null;

  return (
    <article className="ng-tech-lead ng-live-lead-card">
      <Link to={getArticlePath(article, category)} className="ng-tech-lead-link">
        <div className="ng-tech-lead-image ng-tech-image">
          <StoryImage src={article.image} alt={article.title} category={category} />
        </div>

        <div className="ng-tech-lead-copy">
          <span className="ng-tech-eyebrow">{article.category || category}</span>
          <h3>{article.title}</h3>
          {article.description && <p>{article.description}</p>}
          <span className="ng-tech-read-link">READ STORY ↗</span>
        </div>
      </Link>
    </article>
  );
}

function SupportingStoryCard({ article, category }) {
  if (!article) return null;

  return (
    <article className="ng-tech-support-card ng-live-support-card">
      <Link to={getArticlePath(article, category)} className="ng-tech-support-link">
        <div className="ng-tech-support-image ng-tech-image">
          <StoryImage src={article.image} alt={article.title} category={category} />
        </div>

        <div className="ng-tech-support-copy">
          <span className="ng-tech-eyebrow">{article.category || category}</span>
          <h3>{article.title}</h3>
          {article.description && <p>{article.description}</p>}
          <span className="ng-tech-read-link">READ STORY ↗</span>
        </div>
      </Link>
    </article>
  );
}

function EditorialBrief({ article, desk }) {
  if (!article?.description) return null;

  return (
    <blockquote className="ng-tech-quote ng-live-editorial-brief">
      <span className="ng-tech-quote-mark">“</span>
      <span className="ng-live-brief-label">NEWSGRID EDITORIAL BRIEF</span>
      <p>{article.description}</p>
      <cite>— {desk} · BASED ON REPORTING BY {getSourceName(article)}</cite>
    </blockquote>
  );
}

function EditorialUnit({ articles, category, desk }) {
  const [lead, ...supporting] = articles;

  if (!lead) return null;

  return (
    <section className="ng-live-editorial-unit">
      <LeadStoryCard article={lead} category={category} />
      <EditorialBrief article={lead} desk={desk} />

      {supporting.length > 0 && (
        <div className="ng-tech-support-grid ng-live-support-grid">
          {supporting.map((article, index) => (
            <SupportingStoryCard
              key={article.id || article.url || `${article.title}-${index}`}
              article={article}
              category={category}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function LiveCategoryPage({
  category,
  categoryName,
  desk,
  masthead,
  wallpaperPools = [],
  footerLinks = [],
}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`/api/news/${category}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`News request failed: ${response.status}`);
        }

        const payload = await response.json();
        setArticles(extractArticles(payload));
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('The live news feed could not be loaded. Please refresh the page.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadNews();
    return () => controller.abort();
  }, [category]);

  const wallpaperImages = useMemo(
    () => [0, 1, 2].map((index) => {
      const pool = wallpaperPools[index] || [];
      if (!pool.length) return '';
      return pool[Math.floor(Math.random() * pool.length)];
    }),
    [wallpaperPools]
  );

  const isEntertainment = category === 'entertainment';

  const wallpaperArticles = isEntertainment
    ? articles.slice(0, 2)
    : articles.slice(0, 3);

  const editorialArticles = articles.slice(isEntertainment ? 2 : 3);

  const editorialUnits = Array.from(
    { length: 6 },
    (_, index) => editorialArticles.slice(index * 3, index * 3 + 3)
  );

  const visibleFooterLinks = footerLinks.filter(
    (item) => item.path !== `/category/${category}`
  );

  return (
    <main className={`ng-category-page ng-${category}-page ng-live-category-page`}>
      <header className="ng-live-category-masthead">
        <span>{masthead || `NEWSGRID · ${categoryName}`}</span>
        <span>{desk}</span>
      </header>

      <div className="ng-live-category-content">
        {loading && (
          <div className="ng-live-feed-status">
            Loading the latest {categoryName.toLowerCase()} reports…
          </div>
        )}

        {!loading && error && (
          <div className="ng-live-feed-status ng-live-feed-error">{error}</div>
        )}

        {!loading && !error && articles.length === 0 && (
          <div className="ng-live-feed-status">
            No live reports are currently available in this category.
          </div>
        )}

        {!loading && !error && isEntertainment && (
          <PermanentEntertainmentArticle image={wallpaperImages[0]} />
        )}

        {!loading && !error && wallpaperArticles.map((article, index) => (
          <React.Fragment key={article.id || article.url || `${article.title}-${index}`}>
            <WallpaperArticle
              article={article}
              image={wallpaperImages[isEntertainment ? index + 1 : index]}
              category={category}
              categoryName={categoryName}
              position={index}
            />

            <div className="ng-live-editorial-sequence">
              <EditorialUnit
                articles={editorialUnits[index * 2]}
                category={category}
                desk={desk}
              />

              <EditorialUnit
                articles={editorialUnits[index * 2 + 1]}
                category={category}
                desk={desk}
              />
            </div>
          </React.Fragment>
        ))}

        {!loading && !error && isEntertainment && (
          <div className="ng-live-editorial-sequence">
            <EditorialUnit
              articles={editorialUnits[4]}
              category={category}
              desk={desk}
            />
            <EditorialUnit
              articles={editorialUnits[5]}
              category={category}
              desk={desk}
            />
          </div>
        )}
      </div>

      <footer className="ng-tech-footer ng-live-category-footer">
        <span className="ng-tech-footer-brand">NEWSGRID<span>.</span></span>
        <p>Independent sections. One connected newsroom.</p>

        <nav className="ng-tech-footer-links">
          <Link to="/">HOME</Link>
          {visibleFooterLinks.map((item) => (
            <Link key={item.path} to={item.path}>{item.label}</Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}
