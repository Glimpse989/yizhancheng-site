import { Link, useParams } from 'react-router-dom';
import { getPost, posts } from '../content/journal';
import { site } from '../content/site';
import { articleJsonLd, useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';
import BodyBlocks from '../components/BodyBlocks';
import NotFoundPage from './NotFoundPage';

export default function JournalPostPage() {
  const { slug } = useParams();
  const post = getPost(slug);

  useSeo({
    title: post ? post.title : '日志不存在',
    description: post ? post.summary : '',
    path: `/journal/${slug}`,
    image: post?.cover,
    type: 'article',
    jsonLd: post ? articleJsonLd(post, site) : undefined,
    noindex: !post,
  });

  if (!post) return <NotFoundPage />;

  const i = posts.findIndex((p) => p.slug === post.slug);
  const prev = i > 0 ? posts[i - 1] : null;
  const next = i < posts.length - 1 ? posts[i + 1] : null;

  return (
    <article className="article">
      <div className="container">
        <header className="article__head">
          <p className="meta">
            <Link to="/journal" style={{ color: 'var(--ink-muted)' }}>
              创作日志
            </Link>{' '}
            / {formatDate(post.date)}
          </p>
          <h1 className="article__title">{post.title}</h1>
          <div className="article__meta">
            <span className="meta">{formatDate(post.date)}</span>
            {post.tags.map((t) => (
              <span key={t} className="journal-row__tag">
                {t}
              </span>
            ))}
          </div>
        </header>

        <BodyBlocks blocks={post.body} />

        <nav className="pager measure" aria-label="日志翻页">
          {prev ? (
            <Link to={`/journal/${prev.slug}`} className="pager__link">
              <span className="pager__label">上一篇</span>
              <span className="pager__title">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/journal/${next.slug}`} className="pager__link pager__link--next">
              <span className="pager__label">下一篇</span>
              <span className="pager__title">{next.title}</span>
            </Link>
          )}
        </nav>

        <div className="measure" style={{ marginTop: 40 }}>
          <Link to="/gallery" className="btn btn--secondary">
            去看看画
          </Link>
        </div>
      </div>
    </article>
  );
}
