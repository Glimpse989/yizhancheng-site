import { useEffect } from 'react';

const SITE_NAME = '一盏橙';

// 上线后把 VITE_SITE_ORIGIN 设成真实域名（例如 https://manman.pages.dev），
// canonical / og:url 才会是绝对地址；本地预览时退回当前 origin。
const CONFIGURED_ORIGIN = (import.meta.env.VITE_SITE_ORIGIN || '').replace(/\/$/, '');

export function origin() {
  if (CONFIGURED_ORIGIN) return CONFIGURED_ORIGIN;
  if (typeof window !== 'undefined') return window.location.origin;
  return '';
}

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useSeo({ title, description, path = '/', image, type = 'website', jsonLd, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · 一个人，一支笔，一些还没画好的画`;
    const url = `${origin()}${path}`;
    const absoluteImage = image ? (image.startsWith('http') ? image : `${origin()}${image}`) : '';

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', { name: 'description', content: description || '' });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description || '' });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description || '' });
    if (absoluteImage) {
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage });
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImage });
    }
    upsertLink('canonical', url);
    upsertJsonLd('route-jsonld', jsonLd || null);
  }, [title, description, path, image, type, jsonLd, noindex]);
}

export function personJsonLd(site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.author,
    jobTitle: '绘画初学者',
    description: site.description,
    url: origin() || undefined,
  };
}

export function artworkJsonLd(work, site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: work.title,
    artform: work.category,
    artMedium: work.medium,
    dateCreated: work.date,
    image: `${origin()}${work.cover}`,
    description: work.oneLine,
    creator: { '@type': 'Person', name: site.author },
  };
}

export function articleJsonLd(post, site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    dateModified: post.date,
    description: post.summary,
    image: `${origin()}${post.cover}`,
    author: { '@type': 'Person', name: site.author },
    publisher: { '@type': 'Person', name: site.author },
  };
}
