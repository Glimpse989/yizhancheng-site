import { Link, useParams } from 'react-router-dom';
import { getNovel, nextNovel } from '../content/novels';
import { site } from '../content/site';
import { useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';
import NotFoundPage from './NotFoundPage';

export default function NovelPage() {
  const { slug } = useParams();
  const novel = getNovel(slug);
  const { prev, next } = nextNovel(slug);

  useSeo({
    title: novel ? `${novel.title} · 小说` : '小说不存在',
    description: novel ? novel.summary : '',
    path: `/writing/${slug}`,
    image: novel ? novel.art || '/assets/images/work-oranges.jpg' : undefined,
    type: 'article',
    noindex: !novel,
    jsonLd: novel
      ? {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: novel.title,
          alternateName: novel.subtitle,
          description: novel.summary,
          author: { '@type': 'Person', name: novel.author || site.author },
          dateModified: novel.updated,
        }
      : undefined,
  });

  if (!novel) return <NotFoundPage />;

  const hasChapters = Array.isArray(novel.chapters) && novel.chapters.length > 0;

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">
            小说集 · {novel.subtitle} · {novel.status}
          </p>
          <h1 className="page-head__title">{novel.title}</h1>
          <p className="page-head__lead">{novel.summary}</p>
          <p className="meta" style={{ marginTop: 12 }}>
            {novel.words} · 更新于 {formatDate(novel.updated)} · {novel.source}
            {novel.author ? ` · 作者 ${novel.author}` : ''}
          </p>
          {novel.rated && (
            <p className="meta" style={{ marginTop: 6 }}>
              {novel.rated}
            </p>
          )}
        </header>

        {novel.art && (
          <figure className="novel-figure">
            <img src={novel.art} alt={novel.artCaption} loading="lazy" decoding="async" />
            <figcaption>{novel.artCaption}</figcaption>
          </figure>
        )}

        {hasChapters && (
          <nav className="toc" aria-label="章节目录">
            <p className="toc__label">目录</p>
            <ol>
              {novel.chapters.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>{c.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {hasChapters ? (
          <article className="article" style={{ marginTop: 48 }}>
            {novel.chapters.map((c) => (
              <section key={c.id} id={c.id} className="chapter">
                <h2 className="chapter__title">{c.title}</h2>
                {c.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}
          </article>
        ) : (
          <article className="article" style={{ marginTop: 48 }}>
            <section className="chapter">
              <h2 className="chapter__title">片段</h2>
              {novel.excerpt.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {novel.excerptNote && (
                <p className="meta" style={{ marginTop: 20 }}>
                  {novel.excerptNote}
                </p>
              )}
              <p style={{ marginTop: 24 }}>
                <a
                  className="btn btn--primary"
                  href={novel.external.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ height: 44 }}
                >
                  {novel.external.label}
                </a>
              </p>
              <p className="meta" style={{ marginTop: 14, maxWidth: 'var(--measure)' }}>
                链接会打开 archiveofourown.org，那边有完整分级提示；这本书是 Mature 分级，未成年别点。
              </p>
            </section>
          </article>
        )}

        <div className="article-foot">
          <Link to="/writing" className="link-underline">
            ← 回到小说集
          </Link>
          <div className="article-foot__pager">
            {prev && <Link to={`/writing/${prev.slug}`}>{prev.title}</Link>}
            {next && <Link to={`/writing/${next.slug}`}>{next.title} →</Link>}
          </div>
        </div>

        <div className="studio-panel" style={{ marginBottom: 64 }}>
          <h2 className="studio-panel__title">喜欢这个故事的话</h2>
          <p style={{ marginTop: 12, fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.85 }}>
            可以给它画一张图。封面、内页插图都能单独约，先试画一张也行。
          </p>
          <div style={{ marginTop: 16 }}>
            <Link to="/novel-commission" className="btn btn--primary" style={{ height: 44 }}>
              小说插画怎么约
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
