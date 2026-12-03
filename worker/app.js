// 慢慢画 · Cloudflare Pages Functions 业务逻辑
// 绑定：env.DB (D1) / env.IMAGES (R2) / env.STUDIO_PASSWORD / env.SESSION_SECRET

const COOKIE = 'manman_session';
const SESSION_HOURS = 72;

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

const bad = (message, status = 400) => json({ error: message }, status);

function getCookie(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function toBase64Url(bytes) {
  let bin = '';
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i += 1) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmac(secret, text) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text));
  return toBase64Url(sig);
}

async function issueSession(env) {
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify({ exp })));
  const sig = await hmac(env.SESSION_SECRET || 'dev-secret', payload);
  return `${payload}.${sig}`;
}

async function verifySession(request, env) {
  const token = getCookie(request, COOKIE);
  if (!token || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  const expected = await hmac(env.SESSION_SECRET || 'dev-secret', payload);
  if (sig !== expected) return false;
  try {
    const decoded = JSON.parse(new TextDecoder().decode(
      Uint8Array.from(atob(payload.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
    ));
    return decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function safeEqual(a = '', b = '') {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i += 1) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

function slugify(input) {
  const base = String(input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${base || 'work'}-${Math.random().toString(36).slice(2, 7)}`;
}

const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max);

export async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api/, '') || '/';
  const method = request.method.toUpperCase();

  if (path === '/health' && method === 'GET') return json({ ok: true });

  // ---- 图片（R2 直出） ----
  if (path.startsWith('/images/') && method === 'GET') {
    const key = decodeURIComponent(path.slice('/images/'.length));
    if (!env.IMAGES) return bad('图片存储未绑定', 503);
    const obj = await env.IMAGES.get(key);
    if (!obj) return bad('图片不存在', 404);
    const headers = new Headers();
    obj.writeHttpMetadata(headers);
    headers.set('etag', obj.httpEtag);
    headers.set('cache-control', 'public, max-age=31536000, immutable');
    return new Response(obj.body, { headers });
  }

  // ---- 留言 ----
  if (path === '/comments' && method === 'GET') {
    const work = url.searchParams.get('work');
    if (!env.DB) return json({ comments: [] });
    const stmt = work
      ? env.DB.prepare(
          "select id, name, content, mood, work_slug, created_at from comments where status='visible' and work_slug=? order by created_at desc limit 100",
        ).bind(work)
      : env.DB.prepare(
          "select id, name, content, mood, work_slug, created_at from comments where status='visible' order by created_at desc limit 100",
        );
    const { results } = await stmt.all();
    return json({ comments: results || [] });
  }

  if (path === '/comments' && method === 'POST') {
    if (!env.DB) return bad('留言后台还没有接通', 503);
    let body;
    try {
      body = await request.json();
    } catch {
      return bad('请求格式不对');
    }
    const name = clean(body.name, 20);
    const content = clean(body.content, 500);
    const mood = clean(body.mood, 10) || null;
    const work = clean(body.work, 60) || null;
    if (!name) return bad('留一个称呼吧');
    if (content.length < 5) return bad('内容太短了，至少 5 个字');
    const id = crypto.randomUUID();
    const created_at = new Date().toISOString();
    await env.DB.prepare(
      "insert into comments (id, name, content, mood, work_slug, status, created_at) values (?, ?, ?, ?, ?, 'visible', ?)",
    )
      .bind(id, name, content, mood, work, created_at)
      .run();
    return json({ comment: { id, name, content, mood, work_slug: work, created_at } }, 201);
  }

  // ---- 作品（公开读） ----
  if (path === '/works' && method === 'GET') {
    if (!env.DB) return json({ works: [] });
    const authed = await verifySession(request, env);
    const sql = authed
      ? 'select * from works order by date desc'
      : "select * from works where status='published' order by date desc";
    const { results } = await env.DB.prepare(sql).all();
    return json({ works: results || [] });
  }

  // ---- 后台 ----
  if (path === '/studio/session' && method === 'GET') {
    return json({ authed: await verifySession(request, env) });
  }

  if (path === '/studio/login' && method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return bad('请求格式不对');
    }
    const expected = env.STUDIO_PASSWORD || '';
    if (!expected) return bad('还没有设置发布密码（STUDIO_PASSWORD）', 503);
    if (!safeEqual(clean(body.password, 100), expected)) return bad('密码不对', 401);
    const token = await issueSession(env);
    return json(
      { ok: true },
      200,
      { 'set-cookie': `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}` },
    );
  }

  if (path === '/studio/logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0` });
  }

  const authed = await verifySession(request, env);

  if (path === '/studio/upload' && method === 'POST') {
    if (!authed) return bad('请先登录', 401);
    if (!env.IMAGES) return bad('图片存储未绑定', 503);
    const form = await request.formData();
    const file = form.get('file');
    if (!file || typeof file === 'string') return bad('没有收到图片');
    if (file.size > 8 * 1024 * 1024) return bad('图片超过 8 MB');
    const type = file.type || 'image/jpeg';
    const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
    const key = `works/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    await env.IMAGES.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: type } });
    return json({ url: `/api/images/${key}` }, 201);
  }

  if (path === '/studio/works' && method === 'POST') {
    if (!authed) return bad('请先登录', 401);
    if (!env.DB) return bad('数据库未绑定', 503);
    let body;
    try {
      body = await request.json();
    } catch {
      return bad('请求格式不对');
    }
    const title = clean(body.title, 60);
    const cover = clean(body.cover, 300);
    if (title.length < 2) return bad('标题至少 2 个字');
    if (!cover) return bad('缺少作品图');
    const work = {
      id: crypto.randomUUID(),
      slug: slugify(title),
      title,
      category: clean(body.category, 20) || '色彩练习',
      medium: clean(body.medium, 60),
      size_text: clean(body.size, 40),
      spent: clean(body.spent, 60),
      date: clean(body.date, 10) || new Date().toISOString().slice(0, 10),
      one_line: clean(body.oneLine, 120),
      body: clean(body.body, 4000),
      cover_url: cover,
      status: 'published',
      created_at: new Date().toISOString(),
    };
    await env.DB.prepare(
      `insert into works (id, slug, title, category, medium, size_text, spent, date, one_line, body, cover_url, status, created_at)
       values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        work.id,
        work.slug,
        work.title,
        work.category,
        work.medium,
        work.size_text,
        work.spent,
        work.date,
        work.one_line,
        work.body,
        work.cover_url,
        work.status,
        work.created_at,
      )
      .run();
    return json({ work }, 201);
  }

  const statusMatch = path.match(/^\/studio\/works\/([^/]+)$/);
  if (statusMatch && method === 'PATCH') {
    if (!authed) return bad('请先登录', 401);
    if (!env.DB) return bad('数据库未绑定', 503);
    let body;
    try {
      body = await request.json();
    } catch {
      return bad('请求格式不对');
    }
    const sets = [];
    const values = [];
    if (body.status === 'draft' || body.status === 'published') {
      sets.push('status=?');
      values.push(body.status);
    }
    // 日期就是顺序：改一件的日期，作品集、首页首屏、上下篇都会跟着重排
    if (body.date !== undefined) {
      const date = clean(body.date, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return bad('日期格式应为 YYYY-MM-DD');
      sets.push('date=?');
      values.push(date);
    }
    if (!sets.length) return bad('没有要更新的字段');
    await env.DB.prepare(`update works set ${sets.join(', ')} where id=?`)
      .bind(...values, statusMatch[1])
      .run();
    return json({ ok: true, status: body.status ?? null, date: body.date ?? null });
  }

  return bad('接口不存在', 404);
}
