import { useMemo, useState } from 'react';
import { categories, works } from '../content/works';
import { site } from '../content/site';
import { useSeo } from '../lib/seo';
import { useWorks } from '../lib/works-source';
import ArtworkCard from '../components/ArtworkCard';

const PAGE = 8;

export default function GalleryPage() {
  const [active, setActive] = useState('全部');
  const [limit, setLimit] = useState(PAGE);
  const allWorks = useWorks();

  useSeo({
    title: '作品集',
    description: '数位板与铅笔的练习记录：色彩练习、造型练习、构图练习和日常打卡，每张标注尺寸、工具与创作手记。',
    path: '/gallery',
    image: works[0].cover,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '作品集 · 一盏橙',
      about: '绘画作品',
      author: { '@type': 'Person', name: site.author },
    },
  });

  const filtered = useMemo(
    () => (active === '全部' ? allWorks : allWorks.filter((w) => w.category === active)),
    [active, allWorks],
  );

  const visible = filtered.slice(0, limit);

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">作品集</p>
          <h1 className="page-head__title">一共 {allWorks.length} 张，全部摊开给你看</h1>
          <p className="page-head__lead">
            数位板画的和铅笔画的都在这里，按练的东西分四类：色彩、造型、构图，还有每天那张打卡。每张都写了当时用了什么工具、画了多久，以及哪里画坏了。
          </p>
        </header>

        <div className="chips" role="tablist" aria-label="按练习类型筛选">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              className={`chip${active === c ? ' is-active' : ''}`}
              onClick={() => {
                setActive(c);
                setLimit(PAGE);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="meta" style={{ marginBottom: 20 }}>
          当前 {filtered.length} 张
        </p>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3>这个分类还没有画</h3>
            <p>换一个看看，或者等我这周更新。</p>
            <button type="button" className="btn btn--secondary" onClick={() => setActive('全部')}>
              看全部作品
            </button>
          </div>
        ) : (
          <div className="art-grid">
            {visible.map((w) => (
              <ArtworkCard key={w.slug} work={w} />
            ))}
          </div>
        )}

        {filtered.length > visible.length && (
          <div style={{ marginTop: 32 }}>
            <button type="button" className="btn btn--secondary btn--block" onClick={() => setLimit((n) => n + PAGE)}>
              加载更多（还有 {filtered.length - visible.length} 张）
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
