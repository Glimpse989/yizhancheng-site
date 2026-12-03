import { useEffect, useState } from 'react';
import { api, isOffline } from '../lib/api';
import { useSeo } from '../lib/seo';
import { formatDate } from '../lib/utils';
import { categories } from '../content/works';

const EMPTY = {
  title: '',
  category: '色彩练习',
  medium: '',
  size: '',
  spent: '',
  date: new Date().toISOString().slice(0, 10),
  oneLine: '',
  body: '',
  cover: '',
};

export default function StudioPage() {
  const [phase, setPhase] = useState('checking');
  const [offline, setOffline] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');
  const [noticeKind, setNoticeKind] = useState('ok');
  const [listNotice, setListNotice] = useState('');

  useSeo({
    title: '发布台',
    description: '站主的作品发布台，不对外公开。',
    path: '/studio',
    noindex: true,
  });

  async function bootstrap() {
    setPhase('checking');
    const res = await api.session();
    if (isOffline(res)) {
      setOffline(true);
      setPhase('out');
      return;
    }
    setOffline(false);
    if (res.ok && res.data && res.data.authed) {
      setPhase('in');
      loadWorks();
    } else {
      setPhase('out');
    }
  }

  async function loadWorks() {
    const res = await api.works();
    if (res.ok && res.data && Array.isArray(res.data.works)) setItems(res.data.works);
  }

  useEffect(() => {
    bootstrap();
  }, []);

  async function login(e) {
    e.preventDefault();
    setLoginError('');
    if (!password.trim()) {
      setLoginError('先输入发布密码。');
      return;
    }
    const res = await api.login(password);
    if (res.ok) {
      setPassword('');
      setPhase('in');
      loadWorks();
      return;
    }
    setLoginError(res.error === 'offline' ? '连不上后台，检查一下服务有没有启动。' : res.error || '密码不对。');
  }

  async function logout() {
    await api.logout();
    setPhase('out');
  }

  function validate() {
    const next = {};
    if (form.title.trim().length < 2) next.title = '标题至少 2 个字。';
    if (!form.cover) next.cover = '先上传一张作品图。';
    if (!form.medium.trim()) next.medium = '写一下工具，比如「数位板 · 2400 × 3000 px」。';
    if (!form.date) next.date = '选一个完成日期。';
    if (form.oneLine.trim().length < 4) next.oneLine = '写一句这张画的感觉，至少 4 个字。';
    return next;
  }

  async function upload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setNotice('图片太大了，8 MB 以内比较合适。');
      setNoticeKind('error');
      return;
    }
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    const res = await api.upload(fd);
    setUploading(false);
    if (res.ok && res.data && res.data.url) {
      setForm((f) => ({ ...f, cover: res.data.url }));
      setErrors((prev) => ({ ...prev, cover: undefined }));
    } else {
      setNoticeKind('error');
      setNotice(res.error === 'offline' ? '后台没连上，图片传不上去。' : res.error || '上传失败。');
    }
  }

  async function submit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`studio-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    const res = await api.createWork({ ...form });
    setSubmitting(false);
    if (res.ok && res.data && res.data.work) {
      setItems((prev) => sortByDate([res.data.work, ...prev]));
      setForm({ ...EMPTY, date: new Date().toISOString().slice(0, 10) });
      setNoticeKind('ok');
      setNotice('已经发出去了，作品集里马上就能看到。');
      return;
    }
    setNoticeKind('error');
    setNotice(res.error === 'offline' ? '后台没连上，这次没发出去。' : res.error || '没发出去，再试一次？');
  }

  // 日期即顺序，所以每次改动都按日期倒序重排，看板上的排位和作品集一致
  function sortByDate(list) {
    return [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }

  async function changeDate(work, date) {
    if (!date || date === work.date) return;
    const before = work.date;
    setItems((prev) => sortByDate(prev.map((w) => (w.id === work.id ? { ...w, date } : w))));
    setListNotice('');
    const res = await api.setWorkDate(work.id, date);
    if (res.ok) {
      setListNotice(`《${work.title}》改到 ${formatDate(date)} 了，作品集和首页的顺序已经跟着变。`);
      return;
    }
    setItems((prev) => sortByDate(prev.map((w) => (w.id === work.id ? { ...w, date: before } : w))));
    setListNotice(res.error || '日期没改成功。');
  }

  async function toggle(work) {
    const nextStatus = work.status === 'published' ? 'draft' : 'published';
    const res = await api.setWorkStatus(work.id, nextStatus);
    if (res.ok) {
      setItems((prev) => prev.map((w) => (w.id === work.id ? { ...w, status: nextStatus } : w)));
    } else {
      setNoticeKind('error');
      setNotice(res.error || '状态没改成功。');
    }
  }

  return (
    <div className="studio">
      <div className="container container--wide">
        <header className="page-head" style={{ paddingTop: 8 }}>
          <p className="eyebrow">发布台 · 只有站主能进</p>
          <h1 className="page-head__title">把新画的挂上去</h1>
          <p className="page-head__lead">上传图、填基本信息、点发布。作品集会立刻更新，不用重新部署。</p>
        </header>

        {offline && (
          <div style={{ marginBottom: 24 }}>
            <div className="note-banner">
              现在还没连上后台。发布台需要在部署到 Cloudflare Pages 之后（或在本地同时运行发布服务）才能用。
              下面的表单可以先填，但发布和上传会失败。绑定方法写在项目根目录的 <code>README-DEPLOY.md</code> 里。
            </div>
          </div>
        )}

        {phase === 'checking' && <p className="meta">正在检查登录状态…</p>}

        {phase === 'out' && (
          <div className="studio-panel" style={{ maxWidth: 460 }}>
            <div className="studio-panel__head">
              <h2 className="studio-panel__title">输入发布密码</h2>
              <span className="status-pill">未登录</span>
            </div>
            <form onSubmit={login} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="studio-password">
                  密码
                </label>
                <input
                  id="studio-password"
                  className="input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                {loginError && (
                  <p className="form-error" role="alert">
                    <span aria-hidden="true">!</span> {loginError}
                  </p>
                )}
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn--primary">
                  进去
                </button>
              </div>
            </form>
          </div>
        )}

        {phase === 'in' && (
          <div className="studio__grid">
            <div className="studio-panel">
              <div className="studio-panel__head">
                <h2 className="studio-panel__title">新建一件作品</h2>
                <button type="button" className="btn btn--quiet" onClick={logout}>
                  退出
                </button>
              </div>

              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label className="field__label" htmlFor="studio-title">
                    标题
                  </label>
                  <input
                    id="studio-title"
                    className="input"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    aria-invalid={Boolean(errors.title)}
                    placeholder="比如「窗台上的两个橙子」"
                  />
                  {errors.title && (
                    <p className="form-error" role="alert">
                      <span aria-hidden="true">!</span> {errors.title}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-cover">
                    作品图
                  </label>
                  <input id="studio-cover" type="file" accept="image/*" onChange={upload} className="input" style={{ paddingTop: 12 }} />
                  {uploading && <p className="field__help">正在上传…</p>}
                  {errors.cover && (
                    <p className="form-error" role="alert">
                      <span aria-hidden="true">!</span> {errors.cover}
                    </p>
                  )}
                  <div className="upload-preview">
                    {form.cover ? <img src={form.cover} alt="刚上传的作品预览" /> : <span>图片会显示在这里（建议 4:5 或 3:4，长边 1200px 左右）</span>}
                  </div>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-category">
                    分类
                  </label>
                  <select
                    id="studio-category"
                    className="input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.filter((c) => c !== '全部').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-medium">
                    材料
                  </label>
                  <input
                    id="studio-medium"
                    className="input"
                    value={form.medium}
                    onChange={(e) => setForm({ ...form, medium: e.target.value })}
                    aria-invalid={Boolean(errors.medium)}
                  />
                  {errors.medium && (
                    <p className="form-error" role="alert">
                      <span aria-hidden="true">!</span> {errors.medium}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-size">
                    尺寸
                  </label>
                  <input
                    id="studio-size"
                    className="input"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    placeholder="18 × 22 cm"
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-spent">
                    耗时
                  </label>
                  <input
                    id="studio-spent"
                    className="input"
                    value={form.spent}
                    onChange={(e) => setForm({ ...form, spent: e.target.value })}
                    placeholder="约 3 小时，分了两个晚上"
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-date">
                    完成日期
                  </label>
                  <input
                    id="studio-date"
                    className="input"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    aria-invalid={Boolean(errors.date)}
                  />
                  {errors.date && (
                    <p className="form-error" role="alert">
                      <span aria-hidden="true">!</span> {errors.date}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-oneLine">
                    一句话
                  </label>
                  <input
                    id="studio-oneLine"
                    className="input"
                    value={form.oneLine}
                    onChange={(e) => setForm({ ...form, oneLine: e.target.value })}
                    aria-invalid={Boolean(errors.oneLine)}
                    placeholder="这张画你最想说的那一句"
                  />
                  {errors.oneLine && (
                    <p className="form-error" role="alert">
                      <span aria-hidden="true">!</span> {errors.oneLine}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="studio-body">
                    创作手记（可留空）
                  </label>
                  <textarea
                    id="studio-body"
                    className="textarea"
                    value={form.body}
                    onChange={(e) => setForm({ ...form, body: e.target.value })}
                    placeholder="空一行分段。写你怎么画的、哪里画坏了都行。"
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn--primary" disabled={submitting || uploading}>
                    {submitting ? '正在发布…' : '发布到作品集'}
                  </button>
                </div>
                {notice && (
                  <p className={noticeKind === 'ok' ? 'form-hint' : 'form-error'} role="status" style={{ marginTop: 12 }}>
                    {notice}
                  </p>
                )}
              </form>
            </div>

            <div className="studio-panel">
              <div className="studio-panel__head">
                <h2 className="studio-panel__title">已发布的作品</h2>
                <span className="status-pill">{items.length} 件</span>
              </div>
              <p className="studio-hint">列表按日期倒序，改日期就改顺序。</p>
              {listNotice && (
                <p className="form-hint" role="status" style={{ marginTop: -8, marginBottom: 16 }}>
                  {listNotice}
                </p>
              )}

              {items.length === 0 ? (
                <div className="empty-state">
                  <h3>还没有从发布台发过作品</h3>
                  <p>左边填一件，或者继续用别人给你的稿子。</p>
                </div>
              ) : (
                <div className="studio-list">
                  {items.map((w) => (
                    <div key={w.id} className="studio-row">
                      <div className="studio-row__main">
                        <p className="studio-row__title">{w.title}</p>
                        <p className="studio-row__meta">{w.category}</p>
                        <label className="studio-row__date">
                          <span className="studio-row__date-label">日期</span>
                          <input
                            type="date"
                            value={w.date}
                            onChange={(e) => changeDate(w, e.target.value)}
                            aria-label={`《${w.title}》的日期，改完顺序会跟着变`}
                          />
                        </label>
                      </div>
                      <span className={`status-pill${w.status === 'published' ? '' : ' status-pill--draft'}`}>
                        {w.status === 'published' ? '已上架' : '草稿'}
                      </span>
                      <button type="button" className="btn btn--quiet" onClick={() => toggle(w)}>
                        {w.status === 'published' ? '转草稿' : '上架'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
