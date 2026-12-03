import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';
import { novels } from '../content/novels';
import { useSeo } from '../lib/seo';

const items = [
  {
    title: '设计',
    subtitle: '封面，含人物与简单背景',
    price: '¥ 300 起 / 张',
    text: '竖版 3:4，会留出书名、作者名和一行推荐语的位置。交付 3000px 长边文件，另附一份 300dpi 的印刷版。需要一段简介，或者几句人物气质。',
    time: '约 1–2 周',
  },
  {
    title: '插图',
    subtitle: '按场景算，一次多张有折扣',
    price: '¥ 200 起 / 张',
    text: '黑白或单色，按场景算。同一个章节一次约 4 张以上有折扣。需要你给到那一场的原文片段。',
    time: '约 5–7 天',
  },
  {
    title: '文字稿',
    subtitle: '代写、续写，按成稿字数算',
    price: '¥ 50 / 千字',
    text: '代写或续写，按成稿字数算。给我大纲、人物和你想要的语气，我先写一段试稿给你看，你点头再往下写。',
    time: '按篇幅商定',
  },
];

const steps = [
  { n: '01', title: '把用途说清楚', text: '是封面、内页还是文字稿；发在哪个平台；有没有截止时间。有原文片段最好。' },
  { n: '02', title: '我回一封邮件', text: '两天内回复：能不能画、多少钱、什么时候能开始。不合适我会直接说不合适。' },
  { n: '03', title: '小稿 → 定稿 → 交文件', text: '先看小稿，确认后再往下画；正式稿发带水印预览，付款后给无水印原图。' },
];

const faqs = [
  {
    q: '一定要先把整本小说发给我看吗？',
    a: '不用。封面只需要一段简介和人物气质；内页给我那一场的原文就够。整本发过来我反而看不完。',
  },
  {
    q: '能按章长期合作吗？',
    a: '可以，按月谈。一次 4 张起有折扣，开始前我会先跟你把人物形象对一次，之后画同一批人不用重新确认。',
  },
  {
    q: '商用和独家怎么算？',
    a: '个人阅读、免费连载、自己打印都不额外收费。付费平台连载、实体书、周边这类商业使用要单独授权，价格按用途定，会写清楚能不能转授权。',
  },
  {
    q: '文字稿是怎么算钱的？',
    a: '千字 ¥50，按最后的成稿字数算。写之前我会先写一段试稿给你看语气对不对，定下来之后按实际字数结。',
  },
  {
    q: '可以用 AI 画吗？',
    a: '不用。这里所有图都是数位板画的（少数是铅笔素描扫描），我会把小稿和过程图留给你，你能看出它是怎么来的。',
  },
];

export default function NovelCommissionPage() {
  const [open, setOpen] = useState(0);

  useSeo({
    title: '小说插画约稿',
    description: '小说插画：封面与内页插图的报价、周期、交付与商用授权说明，也可以按千字约文字稿。',
    path: '/novel-commission',
    image: '/assets/images/work-oranges.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: '小说插画约稿',
      provider: { '@type': 'Person', name: site.author },
      areaServed: 'CN',
      description: '小说封面与内页插图的定制绘制。',
    },
  });

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">小说插画</p>
          <h1 className="page-head__title">给小说画一张配得上它的图</h1>
          <p className="page-head__lead">
            设计（封面）、插图、文字稿分开报价。先说清楚用在哪、给谁看，我给的数才对得上。
          </p>
        </header>

        <div className="card-grid card-grid--3">
          {items.map((c) => (
            <article key={c.title} className="price-card">
              <h2 className="price-card__title">{c.title}</h2>
              {c.subtitle && <p className="price-card__subtitle">{c.subtitle}</p>}
              <p className="price-card__price">{c.price}</p>

              {c.text && <p className="price-card__text">{c.text}</p>}
              {c.time && <p className="price-card__time">周期 · {c.time}</p>}
            </article>
          ))}
        </div>

        <section className="section--tight">
          <h2 className="heading__title" style={{ marginBottom: 20 }}>
            大概长这样
          </h2>
          <div className="card-grid card-grid--2">
            <figure className="figure" style={{ margin: 0 }}>
              <img src="/assets/images/work-oranges.jpg" alt="封面比例示例：窗台上的两个橙子" loading="lazy" />
              <figcaption className="meta" style={{ marginTop: 10 }}>
                封面比例示例 · 竖版 3:4，上方留书名
              </figcaption>
            </figure>
            <figure className="figure" style={{ margin: 0 }}>
              <img src="/assets/images/work-rainy-alley.jpg" alt="内页插图示例：雨天的巷口" loading="lazy" />
              <figcaption className="meta" style={{ marginTop: 10 }}>
                内页插图示例 · 小场景，留白给正文
              </figcaption>
            </figure>
          </div>
          <p className="meta" style={{ marginTop: 14 }}>
            以上是我自己的画，用来示意版式；真正画的时候会照着你的故事来。
          </p>

        </section>

        <section className="section--tight">
          <h2 className="heading__title" style={{ marginBottom: 20 }}>
            交付与授权，先讲明白
          </h2>
          <ul className="plain-list">
            <li>交付 PNG / JPG，长边 3000px；封面另给一版 300dpi 印刷文件。</li>
            <li>个人阅读、免费连载、自己打印：不额外收费，署名「图 / 一盏橙」就行。</li>
            <li>付费平台连载、实体书、周边等商业使用：单独授权，会写清使用范围与期限。</li>
            <li>不做二次转售，也不把同一张图再卖给别人。</li>
            <li>本站不支持在线支付，沟通与收款都在邮件里完成。</li>
          </ul>
        </section>

        <section className="section--tight">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            大概是这样走
          </h2>
          <div className="card-grid card-grid--3">
            {steps.map((s) => (
              <div key={s.n} className="price-card">
                <p className="eyebrow">{s.n}</p>
                <h3 className="price-card__title" style={{ marginTop: 10 }}>
                  {s.title}
                </h3>
                <p className="price-card__text">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section--tight" data-component="faq">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            常被问的问题
          </h2>
          <div className="faq">
            {faqs.map((f, i) => (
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

        <div className="studio-panel" style={{ marginBottom: 64 }}>
          <h2 className="studio-panel__title">准备好了就写信给我</h2>
          <p style={{ marginTop: 12, fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.85 }}>
            在约稿页填一下用途、篇幅和期望时间，或者直接写邮件。我两天内回复。
          </p>
          <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn--primary" style={{ height: 44 }}>
              去填约稿表单
            </Link>
            <Link to="/writing" className="btn btn--quiet" style={{ height: 44 }}>
              先看看我写的小说（{novels.length} 部）
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
