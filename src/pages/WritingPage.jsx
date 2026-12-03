import { Link } from 'react-router-dom';
import { novels } from '../content/novels';
import { site } from '../content/site';
import { useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';

export default function WritingPage() {
  useSeo({
    title: '小说集',
    description: '一盏橙写的小说：目前一部足球 RPF 同人《Limerence》，站内放节选片段，全文在 AO3。',
    path: '/writing',
    image: novels[0].art || '/assets/images/work-oranges.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '小说集 · 一盏橙',
      author: { '@type': 'Person', name: site.author },
      hasPart: novels.map((n) => ({ '@type': 'Book', name: n.title, url: `/writing/${n.slug}` })),
    },
  });

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">小说集</p>
          <h1 className="page-head__title">字写得比画慢，但一直在写</h1>
          <p className="page-head__lead">
            目前放了一部，站内只贴片段，全文在 AO3 那边。
          </p>
        </header>

        <ul className="novel-list">
          {novels.map((n, i) => (
            <li key={n.slug} className="novel-row">
              <span className="novel-row__no">{String(i + 1).padStart(2, '0')}</span>
              <div className="novel-row__main">
                <div className="novel-row__top">
                  <h2 className="novel-row__title">
                    <Link to={`/writing/${n.slug}`}>{n.title}</Link>
                  </h2>
                  <span className={`novel-status${n.status === '连载中' ? ' is-ongoing' : ''}`}>{n.status}</span>
                </div>
                <p className="novel-row__sub">{n.subtitle}</p>
                <p className="novel-row__summary">{n.summary}</p>
                <p className="novel-row__meta">
                  {n.words} · 更新于 {formatDate(n.updated)} · {n.rated}
                </p>
                <p className="novel-row__meta" style={{ marginTop: 8 }}>
                  <a href={n.external.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {n.external.label} ↗
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="studio-panel" style={{ marginTop: 40 }} data-component="writing-commission">
          <h2 className="studio-panel__title">想找人写，或者找人给小说插画？</h2>
          <p style={{ marginTop: 12, fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.85 }}>
            约文稿 <strong>千字 ¥ 50</strong>，代写、续写都接，按成稿字数算。小说插画另算：封面与内页插图分开报价，按张算。
          </p>
          <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/novel-commission" className="btn btn--primary" style={{ height: 44 }}>
              去约文稿（千字 ¥ 50）
            </Link>
            <Link to="/contact" className="btn btn--secondary" style={{ height: 44 }}>
              插画与其他约稿
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
