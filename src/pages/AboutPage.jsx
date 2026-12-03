import { useState } from 'react';
import { Link } from 'react-router-dom';
import { about, site } from '../content/site';
import { personJsonLd, useSeo } from '../lib/seo';

export default function AboutPage() {
  const [open, setOpen] = useState(0);

  useSeo({
    title: '关于我',
    description: `${site.author}，画画也写字。这里是我的创作经历、在用的工具和常被问的问题。`,
    path: '/about',
    image: about.timeline[3].image,
    jsonLd: {
      ...personJsonLd(site),
      knowsAbout: ['数位板绘画', '铅笔素描', '小说写作'],
    },
  });

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">关于我</p>
          <h1 className="page-head__title">{site.author}</h1>
          <p className="page-head__lead">{about.lead}</p>
        </header>

        <div className="stack measure" style={{ marginBottom: 56 }}>
          {about.story.map((p, i) => (
            <p key={i} style={{ fontSize: 17, lineHeight: 1.85 }}>
              {p}
            </p>
          ))}
        </div>

        <section className="section--tight" data-component="timeline">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            我走到哪儿了
          </h2>
          <ul className="timeline">
            {about.timeline.map((t) => (
              <li key={t.date} className="timeline__item">
                <span className="timeline__dot" aria-hidden="true" />
                <div>
                  <p className="timeline__date">{t.date}</p>
                  <h3 className="timeline__title">{t.title}</h3>
                  <p className="timeline__text">{t.text}</p>
                  {t.image && <img className="timeline__img" src={t.image} alt={t.title} loading="lazy" />}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section--tight" data-component="tools">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            我在用的东西
          </h2>
          <div className="card-grid card-grid--2">
            <div className="price-card">
              <div className="tool-group">
                <h3>上色</h3>
                <ul>
                  {about.tools.paint.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="price-card">
              <div className="tool-group">
                <h3>画线</h3>
                <ul>
                  {about.tools.draw.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section--tight" data-component="faq">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            常被问的问题
          </h2>
          <div className="faq">
            {about.faq.map((f, i) => (
              <div key={f.q} className={`faq__item${open === i ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {f.q}
                  <span className="faq__sign" aria-hidden="true" />
                </button>
                {open === i && <p className="faq__a">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn btn--primary">
            想聊约稿
          </Link>
          <Link to="/community" className="btn btn--secondary">
            去留言墙
          </Link>
        </div>
      </div>
    </div>
  );
}
