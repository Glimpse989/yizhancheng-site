// 本地发布服务：在没有 Cloudflare 的情况下把 /api 跑起来。
// 数据存在 .accio/dev-store.json，图片存在 .accio/dev-uploads/。
// 用法：npm run dev:api   （另开一个终端跑 npm run preview 或 npm run dev）

import http from 'node:http';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORE_DIR = path.join(ROOT, '.accio');
const STORE_FILE = path.join(STORE_DIR, 'dev-store.json');
const UPLOAD_DIR = path.join(STORE_DIR, 'dev-uploads');
const PORT = Number(process.env.DEV_API_PORT || 8788);
const PASSWORD = process.env.STUDIO_PASSWORD || 'manman';

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

function readStore() {
  try {
    return JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
  } catch {
    return { works: [], comments: [] };
  }
}

function writeStore(data) {
  fs.mkdirSync(STORE_DIR, { recursive: true });
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf8');
}

const sessions = new Set();

function send(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function cookies(req) {
  const raw = req.headers.cookie || '';
  return raw.split(';').reduce((acc, part) => {
    const [k, ...rest] = part.trim().split('=');
    if (k) acc[k] = decodeURIComponent(rest.join('='));
    return acc;
  }, {});
}

function isAuthed(req) {
  const token = cookies(req).manman_session;
  return Boolean(token && sessions.has(token));
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
  });
}

function parseMultipart(buffer, boundary) {
  const delim = Buffer.from(`--${boundary}`);
  const parts = [];
  let start = buffer.indexOf(delim);
  while (start !== -1) {
    const next = buffer.indexOf(delim, start + delim.length);
    if (next === -1) break;
    const chunk = buffer.subarray(start + delim.length + 2, next);
    const headerEnd = chunk.indexOf('\r\n\r\n');
    if (headerEnd !== -1) {
      const header = chunk.subarray(0, headerEnd).toString('utf8');
      const body = chunk.subarray(headerEnd + 4, chunk.length - 2);
      parts.push({ header, body });
    }
    start = next;
  }
  return parts;
}

const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max);

function slugify(input) {
  const base = String(input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${base || 'work'}-${Math.random().toString(36).slice(2, 7)}`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname.replace(/^\/api/, '') || '/';
  const method = req.method.toUpperCase();
  const store = readStore();

  try {
    if (p === '/health') return send(res, 200, { ok: true });

    if (p.startsWith('/images/') && method === 'GET') {
      const key = path.basename(decodeURIComponent(p.slice('/images/'.length)));
      const file = path.join(UPLOAD_DIR, key);
      if (!fs.existsSync(file)) return send(res, 404, { error: '图片不存在' });
      const ext = path.extname(file).toLowerCase();
      const type = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
      res.writeHead(200, { 'content-type': type, 'cache-control': 'public, max-age=60' });
      return fs.createReadStream(file).pipe(res);
    }

    if (p === '/comments' && method === 'GET') {
      const work = url.searchParams.get('work');
      const list = store.comments
        .filter((c) => (work ? c.work_slug === work : true))
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
        .slice(0, 100);
      return send(res, 200, { comments: list });
    }

    if (p === '/comments' && method === 'POST') {
      const body = JSON.parse((await readBody(req)).toString('utf8') || '{}');
      const name = clean(body.name, 20);
      const content = clean(body.content, 500);
      if (!name) return send(res, 400, { error: '留一个称呼吧' });
      if (content.length < 5) return send(res, 400, { error: '内容太短了，至少 5 个字' });
      const comment = {
        id: randomUUID(),
        name,
        content,
        mood: clean(body.mood, 10) || null,
        work_slug: clean(body.work, 60) || null,
        created_at: new Date().toISOString(),
      };
      store.comments.unshift(comment);
      writeStore(store);
      return send(res, 201, { comment });
    }

    if (p === '/works' && method === 'GET') {
      const list = isAuthed(req) ? store.works : store.works.filter((w) => w.status === 'published');
      return send(res, 200, { works: list.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))) });
    }

    if (p === '/studio/session' && method === 'GET') return send(res, 200, { authed: isAuthed(req) });

    if (p === '/studio/login' && method === 'POST') {
      const body = JSON.parse((await readBody(req)).toString('utf8') || '{}');
      if (clean(body.password, 100) !== PASSWORD) return send(res, 401, { error: '密码不对' });
      const token = randomUUID();
      sessions.add(token);
      return send(res, 200, { ok: true }, {
        'set-cookie': `manman_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=259200`,
      });
    }

    if (p === '/studio/logout' && method === 'POST') {
      sessions.delete(cookies(req).manman_session);
      return send(res, 200, { ok: true }, { 'set-cookie': 'manman_session=; Path=/; Max-Age=0' });
    }

    if (p === '/studio/upload' && method === 'POST') {
      if (!isAuthed(req)) return send(res, 401, { error: '请先登录' });
      const raw = await readBody(req);
      const boundary = (req.headers['content-type'] || '').split('boundary=')[1];
      if (!boundary) return send(res, 400, { error: '没有收到图片' });
      const parts = parseMultipart(raw, boundary);
      const filePart = parts.find((part) => /filename="/.test(part.header));
      if (!filePart || !filePart.body.length) return send(res, 400, { error: '没有收到图片' });
      if (filePart.body.length > 8 * 1024 * 1024) return send(res, 400, { error: '图片超过 8 MB' });
      const typeMatch = filePart.header.match(/content-type:\s*([^\r\n]+)/i);
      const type = typeMatch ? typeMatch[1].trim() : 'image/jpeg';
      const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
      const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      fs.writeFileSync(path.join(UPLOAD_DIR, key), filePart.body);
      return send(res, 201, { url: `/api/images/${key}` });
    }

    if (p === '/studio/works' && method === 'POST') {
      if (!isAuthed(req)) return send(res, 401, { error: '请先登录' });
      const body = JSON.parse((await readBody(req)).toString('utf8') || '{}');
      const title = clean(body.title, 60);
      const cover = clean(body.cover, 300);
      if (title.length < 2) return send(res, 400, { error: '标题至少 2 个字' });
      if (!cover) return send(res, 400, { error: '缺少作品图' });
      const work = {
        id: randomUUID(),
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
      store.works.unshift(work);
      writeStore(store);
      return send(res, 201, { work });
    }

    const match = p.match(/^\/studio\/works\/([^/]+)$/);
    if (match && method === 'PATCH') {
      if (!isAuthed(req)) return send(res, 401, { error: '请先登录' });
      const body = JSON.parse((await readBody(req)).toString('utf8') || '{}');
      const target = store.works.find((w) => w.id === match[1]);
      if (!target) return send(res, 404, { error: '没有这件作品' });
      if (body.status === 'draft' || body.status === 'published') target.status = body.status;
      // 日期就是顺序：改了日期，列表按日期倒序重排
      if (body.date !== undefined) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(body.date))) return send(res, 400, { error: '日期格式应为 YYYY-MM-DD' });
        target.date = body.date;
      }
      writeStore(store);
      return send(res, 200, { ok: true, status: target.status, date: target.date });
    }

    return send(res, 404, { error: '接口不存在' });
  } catch (err) {
    return send(res, 500, { error: String(err && err.message) });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[dev-api] 发布服务已启动：http://127.0.0.1:${PORT}`);
  console.log(`[dev-api] 发布密码：${PASSWORD}（可用 STUDIO_PASSWORD 环境变量修改）`);
});
