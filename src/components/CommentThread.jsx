import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, isOffline } from '../lib/api';
import { initial, timeAgo, formatDate } from '../lib/utils';
import { moods } from '../content/site';
import { works } from '../content/works';
import NoteBanner from './NoteBanner';

const LOCAL_KEY = 'manman:local-comments';

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeLocal(list) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    /* 存不下就只保留内存态 */
  }
}

export default function CommentThread({ workSlug = null, heading = '说说你的想法', hint }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [lastTry, setLastTry] = useState('');
  const [form, setForm] = useState({ name: '', content: '', mood: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [notice, setNotice] = useState('');

  const workTitles = useMemo(() => Object.fromEntries(works.map((w) => [w.slug, w.title])), []);

  async function load() {
    setLoading(true);
    setRetrying(true);
    const res = await api.comments(workSlug);
    if (res.ok && res.data && Array.isArray(res.data.comments)) {
      setItems(res.data.comments);
      setOffline(false);
    } else {
      const local = readLocal().filter((c) => (workSlug ? c.work_slug === workSlug : true));
      setItems(local.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))));
      setOffline(true);
    }
    setLastTry(formatDate(new Date().toISOString().slice(0, 10)));
    setLoading(false);
    setRetrying(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workSlug]);

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = '留一个称呼吧，随便叫什么。';
    else if (form.name.trim().length > 20) next.name = '称呼太长了，20 个字以内。';
    if (!form.content.trim()) next.content = '还没写内容。';
    else if (form.content.trim().length < 5) next.content = '再写两句？至少 5 个字。';
    else if (form.content.trim().length > 500) next.content = '太长了，500 字以内。';
    return next;
  }

  async function submit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`comment-${first}`)?.focus();
      return;
    }
    setStatus('submitting');
    const payload = { name: form.name.trim(), content: form.content.trim(), mood: form.mood || null, work: workSlug };

    if (offline) {
      const local = {
        id: `local-${Date.now()}`,
        name: payload.name,
        content: payload.content,
        mood: payload.mood,
        work_slug: workSlug,
        created_at: new Date().toISOString(),
        local: true,
      };
      writeLocal([local, ...readLocal()]);
      setItems((prev) => [local, ...prev]);
      setForm({ name: '', content: '', mood: '' });
      setStatus('ok');
      setNotice('已经记在这台设备上了，刷新前都看得到。等后台接通，它会跟着一起上墙。');
      return;
    }

    const res = await api.postComment(payload);
    if (res.ok && res.data && res.data.comment) {
      setItems((prev) => [res.data.comment, ...prev]);
      setForm({ name: '', content: '', mood: '' });
      setStatus('ok');
      setNotice('留言已贴上墙，谢谢你。');
      return;
    }
    if (isOffline(res)) {
      setOffline(true);
      setStatus('error');
      setNotice('刚连了一下没连上，内容还在。可以再试一次，或者先发邮件给我。');
      return;
    }
    setStatus('error');
    setNotice(res.error || '没发出去，再试一次？');
  }

  const submitting = status === 'submitting';

  return (
    <section data-component="comments">
      <h2 className="heading__title" style={{ marginBottom: 8 }}>
        {heading}
      </h2>
      {hint && <p className="body-sm muted" style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 16 }}>{hint}</p>}

      {offline && (
        <div style={{ marginBottom: 20 }}>
          <NoteBanner onRetry={load} lastTry={lastTry} retrying={retrying}>
            现在还没连上留言后台。你可以照常写，留言会先存在这台设备里，刷新前都能看到；想让我一定看到的话，也可以直接发邮件。
          </NoteBanner>
        </div>
      )}

      <form onSubmit={submit} className="form-card" noValidate>
        <div className="field">
          <label className="field__label" htmlFor="comment-name">
            怎么称呼你
          </label>
          <input
            id="comment-name"
            className="input"
            value={form.name}
            maxLength={20}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            aria-invalid={Boolean(errors.name)}
            placeholder="昵称就行"
          />
          {errors.name && (
            <p className="form-error" role="alert">
              <span aria-hidden="true">!</span> {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="comment-content">
            想说的话
          </label>
          <textarea
            id="comment-content"
            className="textarea"
            value={form.content}
            maxLength={500}
            onChange={(e) => {
              setForm({ ...form, content: e.target.value });
              if (errors.content) setErrors({ ...errors, content: undefined });
            }}
            aria-invalid={Boolean(errors.content)}
            placeholder="看到哪张想说什么，或者问我一个具体的技法问题。"
          />
          {errors.content && (
            <p className="form-error" role="alert">
              <span aria-hidden="true">!</span> {errors.content}
            </p>
          )}
          <p className="field__help">{form.content.trim().length} / 500</p>
        </div>

        <div className="field">
          <span className="field__label">带一个心情（可不选）</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {moods.map((m) => (
              <button
                key={m}
                type="button"
                className={`chip${form.mood === m ? ' is-active' : ''}`}
                onClick={() => setForm({ ...form, mood: form.mood === m ? '' : m })}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? '正在贴上…' : '贴上墙'}
          </button>
          {status === 'ok' && <span className="form-hint">{notice}</span>}
          {status === 'error' && (
            <span className="form-error" role="alert">
              {notice}
            </span>
          )}
        </div>
      </form>

      <p className="eyebrow" style={{ marginTop: 32 }}>
        {loading ? '正在加载留言' : `全部留言 · ${items.length}`}
      </p>

      {!loading && items.length === 0 && (
        <div className="empty-state" style={{ marginTop: 12 }}>
          <h3>还没有人留言</h3>
          <p>第一条留给你吧。</p>
        </div>
      )}

      <ul className="comment-list">
        {items.map((c) => (
          <li className="comment" key={c.id}>
            <div className="comment__head">
              <span className="comment__avatar" aria-hidden="true">
                {initial(c.name)}
              </span>
              <div>
                <p className="comment__name">
                  {c.name}
                  {c.local ? ' · 本机暂存' : ''}
                </p>
                <p className="comment__time">{timeAgo(c.created_at)}</p>
              </div>
            </div>
            <p className="comment__body">{c.content}</p>
            <div className="comment__foot">
              <span className="comment__mood">{c.mood || ''}</span>
              {!workSlug && c.work_slug && workTitles[c.work_slug] && (
                <Link className="comment__work" to={`/gallery/${c.work_slug}`}>
                  关于《{workTitles[c.work_slug]}》
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
