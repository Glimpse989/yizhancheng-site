import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredWorks, works } from '../content/works';
import { posts } from '../content/journal';
import { novels } from '../content/novels';
import { site } from '../content/site';
import { api } from '../lib/api';
import { personJsonLd, useSeo } from '../lib/seo';
import { formatDate, initial } from '../lib/utils';
import SectionHeading from '../components/SectionHeading';
import ArtworkCard from '../components/ArtworkCard';
import SubscribeBar from '../components/SubscribeBar';

const stages = [
  {
    label: '01 · 起步',
    title: '先画眼前的东西',
    text: '一个杯子、一个苹果、桌上的台灯。不临摹名画，不追风格，先把看到的东西落到画布上。字是从更早开始的，那时只写给自己看。',
  },
  {
    label: '02 · 练习',
    title: '每天二十分钟',
    text: '定一个低到不会失败的门槛。画砸了就丢进鞋盒，第二天继续；写坏了也一样，先存着不删。三个月翻一次，能看出变化。',
  },
  {
    label: '03 · 现在',
    title: '两样都拿出来给人看',
    text: '最大的那张画了两天，中间整块画糊过一次，也没重开一张。小说那边也终于敢放出来。这个网站把画和字摆在一起，包括画歪的和写坏的。',
  },
];

export default function HomePage() {
  const latest = posts[0];
  const novel = novels[0];
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    let alive = true;
    api.comments().then((res) => {
      if (!alive) return;
      if (res.ok && res.data && Array.isArray(res.data.comments)) setRecent(res.data.comments.slice(0, 3));
    });
    return () => {
      alive = false;
    };
  }, []);

  useSeo({
    title: '',
    description: site.description,
    path: '/',
    image: featuredWorks[0]?.cover,
    jsonLd: personJsonLd(site),
  });

  return (
    <div>
      <section className="hero" data-component="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">画画第一年 · 第 62 张</p>
            <h1 className="hero__title">
              把看见的光，
              <br />
              一笔一笔留下来。
            </h1>
            <p className="hero__lead">
              我叫{site.author}。白天上班，晚上画画，也写点字。这里放着我的画、我写的小说、一些还没弄完的东西。画得不快，字写得更慢，但两样都没停。
            </p>
            <div className="hero__actions">
              <Link to="/gallery" className="btn btn--primary">
                看看画
              </Link>
              <Link to="/writing" className="btn btn--secondary">
                读小说
              </Link>
            </div>
            <p className="hero__note">最新更新 {formatDate(latest.date)} · {latest.title}</p>
          </div>

          <figure className="hero__figure">
            <div className="hero__frame">
              <img src={works[0].cover} alt={works[0].alt} width="1000" height="1250" fetchpriority="high" />
            </div>
            <figcaption className="hero__caption">
              <span className="hero__caption-title">《{works[0].title}》</span>
              <span className="hero__caption-meta">{works[0].medium}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" data-component="featured-works">
        <div className="container">
          <SectionHeading eyebrow="精选" title="最近比较满意的三张" aside={`共 ${works.length} 件已收录`} />
          <div className="art-grid art-grid--featured">
            {featuredWorks.map((w) => (
              <ArtworkCard key={w.slug} work={w} />
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/gallery" className="link-underline">
              看全部作品
            </Link>
          </div>
        </div>
      </section>

      <section className="section" data-component="latest-novel">
        <div className="container">
          <SectionHeading
            eyebrow="小说集"
            title="最近在写的"
            aside={novels.length ? `共 ${novels.length} 部已收录` : null}
            action={
              <Link to="/writing" className="link-underline">
                全部小说
              </Link>
            }
          />
          <article className="novel-feature">
            <div className="novel-feature__body">
              <p className="novel-feature__sub">{novel.subtitle}</p>
              <h3 className="novel-feature__title">{novel.title}</h3>
              <p className="novel-feature__summary">{novel.summary}</p>
              <p className="novel-row__meta">
                {novel.words} · 更新于 {formatDate(novel.updated)} · {novel.status}
              </p>
              <p className="novel-feature__rated">{novel.rated}</p>
              <div className="novel-feature__actions">
                <Link to={`/writing/${novel.slug}`} className="btn btn--primary" style={{ height: 44 }}>
                  读片段
                </Link>
                <a
                  href={novel.external.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                  style={{ height: 44 }}
                >
                  {novel.external.label} ↗
                </a>
              </div>
            </div>
            <figure className="novel-feature__quote">
              <blockquote>{novel.excerpt[0]}</blockquote>
              <figcaption>节选自《{novel.title}》</figcaption>
            </figure>
          </article>
        </div>
      </section>

      <section className="section section--tight" data-component="stages">
        <div className="container">
          <SectionHeading eyebrow="我的三个阶段" title="画和字，都是从一个丑的开始" />
          <div className="card-grid card-grid--3">
            {stages.map((s) => (
              <article key={s.label} className="price-card">
                <p className="eyebrow">{s.label}</p>
                <h3 className="price-card__title" style={{ marginTop: 10 }}>
                  {s.title}
                </h3>
                <p className="price-card__text">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-component="latest-journal">
        <div className="container">
          <SectionHeading eyebrow="创作日志" title="最近写的两篇" action={<Link to="/journal" className="link-underline">全部日志</Link>} />
          <div className="journal-list">
            {posts.slice(0, 2).map((p) => (
              <Link key={p.slug} to={`/journal/${p.slug}`} className="journal-row">
                <span className="journal-row__date">{formatDate(p.date)}</span>
                <span>
                  <h3 className="journal-row__title">{p.title}</h3>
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
      </section>

      <section className="section section--tight" data-component="wall-preview">
        <div className="container">
          <SectionHeading
            eyebrow="留言墙"
            title={recent.length ? '有人在这里说过话' : '墙上还空着'}
            action={<Link to="/community" className="link-underline">去墙上写一句</Link>}
          />
          {recent.length > 0 ? (
            <ul className="comment-list" style={{ marginTop: 0 }}>
              {recent.map((c) => (
                <li key={c.id} className="comment">
                  <div className="comment__head">
                    <span className="comment__avatar" aria-hidden="true">
                      {initial(c.name)}
                    </span>
                    <div>
                      <p className="comment__name">{c.name}</p>
                      <p className="comment__time">{formatDate(c.created_at)}</p>
                    </div>
                  </div>
                  <p className="comment__body">{c.content}</p>
                  <div className="comment__foot">
                    <span className="comment__mood">{c.mood}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <h3>还没有人留言</h3>
              <p>这是新开的一面墙。你写下的第一句会留在这里。</p>
              <Link to="/community" className="btn btn--secondary">
                去写第一句
              </Link>
            </div>
          )}
        </div>
      </section>

      <div className="container">
        <SubscribeBar />
      </div>
    </div>
  );
}
