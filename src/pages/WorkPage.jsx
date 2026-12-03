import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { site } from '../content/site';
import { artworkJsonLd, useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';
import { findNeighbours, useWorks } from '../lib/works-source';
import BodyBlocks from '../components/BodyBlocks';
import CommentThread from '../components/CommentThread';
import Lightbox from '../components/Lightbox';
import NotFoundPage from './NotFoundPage';

export default function WorkPage() {
  const { slug } = useParams();
  const allWorks = useWorks();
  const work = allWorks.find((w) => w.slug === slug) || null;
  const [boxIndex, setBoxIndex] = useState(null);

  useSeo({
    title: work ? work.title : '作品不存在',
    description: work ? `${work.title}。${work.oneLine}` : '',
    path: `/gallery/${slug}`,
    image: work?.cover,
    type: 'article',
    jsonLd: work ? artworkJsonLd(work, site) : undefined,
    noindex: !work,
  });

  if (!work) return <NotFoundPage />;

  const { prev, next } = findNeighbours(allWorks, work.slug);
  const gallery = allWorks.map((w) => ({
    src: w.cover,
    title: w.title,
    medium: w.medium,
    caption: `${w.title} · ${w.medium} · ${w.size}`,
  }));

  return (
    <div className="work">
      <div className="container">
        <p className="meta" style={{ marginBottom: 16 }}>
          <Link to="/gallery" style={{ color: 'var(--ink-muted)' }}>
            作品集
          </Link>{' '}
          / {work.category}
        </p>

        <div className="work__grid">
          <div>
            <div
              className="work__media"
              role="button"
              tabIndex={0}
              aria-label={`放大查看《${work.title}》`}
              onClick={() => setBoxIndex(allWorks.findIndex((w) => w.slug === work.slug))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setBoxIndex(allWorks.findIndex((w) => w.slug === work.slug));
                }
              }}
            >
              <img src={work.cover} alt={work.alt} width="1000" height="1250" />
              <p className="work__hint">点击看大图</p>
            </div>
          </div>

          <div className="work__panel">
            <p className="eyebrow">{work.category}</p>
            <h1 className="work__title">{work.title}</h1>
            <p className="work__oneline">{work.oneLine}</p>

            <dl className="spec-list">
              <dt>材料</dt>
              <dd>{work.medium}</dd>
              <dt>尺寸</dt>
              <dd>{work.size}</dd>
              <dt>耗时</dt>
              <dd>{work.spent}</dd>
              <dt>完成</dt>
              <dd>{formatDate(work.date)}</dd>
            </dl>

            <BodyBlocks blocks={work.body} />

            <nav className="pager" aria-label="作品翻页">
              {prev ? (
                <Link to={`/gallery/${prev.slug}`} className="pager__link">
                  <span className="pager__label">上一件</span>
                  <span className="pager__title">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/gallery/${next.slug}`} className="pager__link pager__link--next">
                  <span className="pager__label">下一件</span>
                  <span className="pager__title">{next.title}</span>
                </Link>
              )}
            </nav>
          </div>
        </div>

        <div className="measure" style={{ marginTop: 64 }}>
          <CommentThread workSlug={work.slug} heading="这张画，想听你说" hint="看到哪一块想说什么都可以。问技法的话，我会尽量写清楚。" />
        </div>
      </div>

      {boxIndex !== null && (
        <Lightbox items={gallery} index={boxIndex} onClose={() => setBoxIndex(null)} onIndexChange={setBoxIndex} />
      )}
    </div>
  );
}
