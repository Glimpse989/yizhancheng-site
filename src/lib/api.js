// 与 Cloudflare Pages Functions(/api/*) 通信的薄封装。
// 本地预览由 scripts/dev-api.mjs 提供同一套接口；接口不可用时页面走温和降级。

const TIMEOUT = 6000;

async function request(path, { method = 'GET', body, headers } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const res = await fetch(`/api${path}`, {
      method,
      headers: body && !(body instanceof FormData) ? { 'content-type': 'application/json' } : headers,
      credentials: 'same-origin',
      body: body ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
      signal: controller.signal,
    });
    let data = null;
    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { raw: text };
      }
    }
    if (!res.ok) {
      return { ok: false, status: res.status, error: (data && data.error) || `请求失败（${res.status}）` };
    }
    return { ok: true, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, error: 'offline', cause: String(err && err.message) };
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  health: () => request('/health'),
  comments: (workSlug) => request(workSlug ? `/comments?work=${encodeURIComponent(workSlug)}` : '/comments'),
  postComment: (payload) => request('/comments', { method: 'POST', body: payload }),
  works: () => request('/works'),
  session: () => request('/studio/session'),
  login: (password) => request('/studio/login', { method: 'POST', body: { password } }),
  logout: () => request('/studio/logout', { method: 'POST' }),
  upload: (formData) => request('/studio/upload', { method: 'POST', body: formData }),
  createWork: (payload) => request('/studio/works', { method: 'POST', body: payload }),
  setWorkStatus: (id, status) => request(`/studio/works/${encodeURIComponent(id)}`, { method: 'PATCH', body: { status } }),
  // 改日期就是改顺序：作品集、首页首屏、上下篇都按日期倒序
  setWorkDate: (id, date) => request(`/studio/works/${encodeURIComponent(id)}`, { method: 'PATCH', body: { date } }),
};

export function isOffline(result) {
  return !result.ok && (result.status === 0 || result.status === 404 || result.status === 405);
}
