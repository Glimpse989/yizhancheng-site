import { useState } from 'react';
import { Link } from 'react-router-dom';
import { commissions, site } from '../content/site';
import { useSeo } from '../lib/seo';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', kind: commissions.items[0].title, message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [noEmail, setNoEmail] = useState(false);
  const [copyState, setCopyState] = useState('idle');

  async function copyEmail() {
    const text = site.email;
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('done');
    } catch {
      // 浏览器不给剪贴板权限时，退回选中文本，让人自己按 Ctrl+C
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopyState('done');
      } catch {
        setCopyState('fail');
      }
    }
    window.setTimeout(() => setCopyState('idle'), 2600);
  }

  useSeo({
    title: '约稿与合作',
    description: '单幅插画、人物半身像、约文稿，以及需要发邮件询问的其它业务：项目、周期与询价方式，以及一句说明：本站不支持在线支付。',
    path: '/contact',
    image: '/assets/images/work-oranges.jpg',
  });

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = '怎么称呼你？';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = '需要一个能收到回信的邮箱。';
    if (form.message.trim().length < 10) next.message = '多说两句吧，至少 10 个字，方便我判断能不能画。';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    if (!site.email) {
      setNoEmail(true);
      return;
    }

    const subject = encodeURIComponent(`约稿咨询 · ${form.kind} · ${form.name}`);
    const body = encodeURIComponent(
      `称呼：${form.name}\n邮箱：${form.email}\n想约：${form.kind}\n\n${form.message}\n\n（这封邮件由一盏橙网站生成）`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">约稿与合作</p>
          <h1 className="page-head__title">我画得慢，接的也不多</h1>
          <p className="page-head__lead">{commissions.lead}看下面的说明，觉得合适再往下聊。</p>
        </header>

        <div className="card-grid card-grid--2">
          {commissions.items.map((c) => (
            <article key={c.title} className="price-card">
              <h2 className="price-card__title">{c.title}</h2>
              {c.subtitle && <p className="price-card__subtitle">{c.subtitle}</p>}
              <p className="price-card__price">{c.price}</p>

              {c.tiers && (
                <ul className="price-card__tiers">
                  {c.tiers.map((t) => (
                    <li key={t.label}>
                      <span>{t.label}</span>
                      <span className="price-card__tier-price">{t.price}</span>
                    </li>
                  ))}
                </ul>
              )}
              {c.footnote && <p className="price-card__footnote">{c.footnote}</p>}
              <p className="price-card__text">{c.text}</p>
              <p className="price-card__time">周期 · {c.time}</p>
            </article>
          ))}
        </div>

        <section className="section--tight">
          <h2 className="heading__title" style={{ marginBottom: 24 }}>
            大概是这样走
          </h2>
          <div className="card-grid card-grid--3">
            {commissions.steps.map((s) => (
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

        <div className="note-banner" style={{ marginBottom: 40 }}>
          {commissions.note}
        </div>

        <div className="work__grid">
          <div>
            <h2 className="heading__title" style={{ marginBottom: 8 }}>
              说说你想要什么
            </h2>
            <p className="body-sm soft" style={{ marginBottom: 20, fontSize: 14 }}>
              填完点「生成邮件」，会打开你的邮件客户端，内容已经写好，你确认后发送就行。
            </p>

            <form onSubmit={submit} className="form-card" noValidate>
              <div className="field">
                <label className="field__label" htmlFor="contact-name">
                  怎么称呼你
                </label>
                <input
                  id="contact-name"
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="form-error" role="alert">
                    <span aria-hidden="true">!</span> {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="contact-email">
                  邮箱
                </label>
                <input
                  id="contact-email"
                  className="input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="用来收回复"
                />
                {errors.email && (
                  <p className="form-error" role="alert">
                    <span aria-hidden="true">!</span> {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="contact-kind">
                  想约什么
                </label>
                <select
                  id="contact-kind"
                  className="input"
                  value={form.kind}
                  onChange={(e) => setForm({ ...form, kind: e.target.value })}
                >
                  {commissions.items.map((c) => (
                    <option key={c.title} value={c.title}>
                      {c.title}（{c.price}）
                    </option>
                  ))}
                  <option value="其他">其他 / 还没想好</option>
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="contact-message">
                  具体说说
                </label>
                <textarea
                  id="contact-message"
                  className="textarea"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="用途、尺寸、想要的感觉、什么时候要。有参考图的话可以先描述一下。"
                />
                {errors.message && (
                  <p className="form-error" role="alert">
                    <span aria-hidden="true">!</span> {errors.message}
                  </p>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn--primary">
                  生成邮件
                </button>
                {sent && <span className="form-hint">邮件已经打开，确认后发送就好。</span>}
              </div>
              {noEmail && (
                <p className="meta" style={{ marginTop: 12 }}>
                  约稿邮箱还没设置好，这封信现在发不出去。可以先<Link to="/community">在留言墙留一句</Link>。
                </p>
              )}
            </form>
          </div>

          <aside className="studio-panel">
            <h2 className="studio-panel__title">也可以直接找我</h2>
            <p style={{ marginTop: 12, fontSize: 15, color: 'var(--ink-soft)' }}>
              不想填表的话，留一句话或写封邮件都行。告诉我用途和大概的尺寸，我会回你一个能不能画、多少钱、什么时候排得上。
            </p>
            <p style={{ marginTop: 16 }}>
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link-underline">
                  {site.email}
                </a>
              ) : (
                <Link to="/community" className="link-underline">
                  先去留言墙留一句
                </Link>
              )}
            </p>
            {site.email && (
              <p style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn--quiet email-copy" onClick={copyEmail}>
                  {copyState === 'done' ? '已复制' : copyState === 'fail' ? '请手动复制' : '复制邮箱'}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copyState === 'done' ? '邮箱已复制到剪贴板' : copyState === 'fail' ? '复制失败，请手动选择邮箱地址' : ''}
                </span>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent('约稿咨询')}`}
                  className="btn btn--quiet email-copy"
                >
                  直接写信
                </a>
              </p>
            )}
            <p className="meta" style={{ marginTop: 24 }}>
              工作日晚上回信
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
