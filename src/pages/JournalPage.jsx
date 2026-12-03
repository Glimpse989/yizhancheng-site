import { Link } from 'react-router-dom';
import { posts } from '../content/journal';
import { site } from '../content/site';
import { useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';

export default function JournalPage() {
  useSeo({
    title: '创作日志',
    description: '一个绘画初学者的学习记录：调色、材料、失败与复盘的原始笔记。',
    path: '/journal',
    image: posts[0].cover,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: '创作日志 · 一盏橙',
      author: { '@type': 'Person', name: site.author },
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        datePublished: p.date,
      })),
    },
  });

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">创作日志</p>
          <h1 className="page-head__title">画坏的、想通的、还没想通的</h1>
          <p className="page-head__lead">不定时更新，每篇都不长。写得没有画得多，但都是真的。</p>
        </header>

        <div className="journal-list">
          {posts.map((p) => (
            <Link key={p.slug} to={`/journal/${p.slug}`} className="journal-row">
              <span className="journal-row__date">{formatDate(p.date)}</span>
              <span>
                <h2 className="journal-row__title">{p.title}</h2>
                <p className="journal-row__summary">{p.summary}</p>
                <span className="journal-row__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="journal-row__tag">
                      {t}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
