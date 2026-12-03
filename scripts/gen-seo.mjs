// 构建后生成每个公开路由的静态 HTML（含独立 title / description / canonical / OG / JSON-LD），
// 以及 sitemap.xml 与 robots.txt。执行：node scripts/gen-seo.mjs（已挂在 npm run build 里）

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { works } from '../src/content/works.js';
import { posts } from '../src/content/journal.js';
import { novels } from '../src/content/novels.js';
import { site } from '../src/content/site.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ORIGIN = (process.env.VITE_SITE_ORIGIN || 'https://REPLACE-WITH-YOUR-DOMAIN').replace(/\/$/, '');
const IS_PLACEHOLDER = ORIGIN.includes('REPLACE-WITH-YOUR-DOMAIN');

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const fullTitle = (t) => (t ? `${t} · 一盏橙` : '一盏橙 · 画没画完，字也没写完');

const routes = [
  {
    path: '/',
    title: fullTitle(''),
    description: site.description,
    image: works[0].cover,
    priority: '1.0',
    jsonLd: { '@context': 'https://schema.org', '@type': 'Person', name: site.author, jobTitle: '绘画初学者', description: site.description },
  },
  {
    path: '/gallery',
    title: fullTitle('作品集'),
    description: '数位板与铅笔的练习记录：色彩练习、造型练习、构图练习和日常打卡，每张标注尺寸、工具与创作手记。',
    image: works[0].cover,
    priority: '0.9',
  },
  {
    path: '/journal',
    title: fullTitle('创作日志'),
    description: '画和字的原始笔记：调色、工具、失败与复盘，也包括写小说时的取舍。',
    image: posts[0].cover,
    priority: '0.8',
  },
  {
    path: '/about',
    title: fullTitle('关于我'),
    description: `${site.author}，画画也写字。这里是我的创作经历、在用的工具和常被问的问题。`,
    image: '/assets/images/work-rainy-alley.jpg',
    priority: '0.7',
  },
  {
    path: '/writing',
    title: fullTitle('小说集'),
    description: '一盏橙写的小说：目前一部足球 RPF 同人《Limerence》，站内节选，全文在 AO3。',
    image: novels[0].art || '/assets/images/work-oranges.jpg',
    priority: '0.8',
  },
  {
    path: '/novel-commission',
    title: fullTitle('小说插画约稿'),
    description: '小说插画：封面与内页插图的报价、周期、交付与商用授权说明，也按千字约文字稿。',
    image: '/assets/images/work-oranges.jpg',
    priority: '0.7',
  },
  {
    path: '/community',
    title: fullTitle('交流'),
    description: '一盏橙的留言墙：聊聊画、提具体的问题，或者说一句你也在学。',
    image: '/assets/images/work-glass-of-water.jpg',
    priority: '0.6',
  },
  {
    path: '/contact',
    title: fullTitle('约稿与合作'),
    description: '单幅插画、人物半身像、约文稿，以及说不清归哪一类、需要发邮件询问的其它业务：流程、周期与询价方式。',
    image: '/assets/images/work-oranges.jpg',
    priority: '0.6',
  },
];

works.forEach((w) => {
  routes.push({
    path: `/gallery/${w.slug}`,
    title: fullTitle(w.title),
    description: `${w.title}。${w.oneLine}材料：${w.medium}，尺寸：${w.size}。`,
    image: w.cover,
    priority: '0.7',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'VisualArtwork',
      name: w.title,
      artMedium: w.medium,
      dateCreated: w.date,
      description: w.oneLine,
      creator: { '@type': 'Person', name: site.author },
    },
  });
});

novels.forEach((n) => {
  routes.push({
    path: `/writing/${n.slug}`,
    title: fullTitle(n.title),
    description: n.summary,
    image: n.art || '/assets/images/work-oranges.jpg',
    priority: '0.7',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: n.title,
      description: n.summary,
      author: { '@type': 'Person', name: n.author || site.author },
      ...(n.external ? { sameAs: n.external.href } : {}),
    },
  });
});

posts.forEach((p) => {
  routes.push({
    path: `/journal/${p.slug}`,
    title: fullTitle(p.title),
    description: p.summary,
    image: p.cover,
    priority: '0.6',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      datePublished: p.date,
      description: p.summary,
      author: { '@type': 'Person', name: site.author },
    },
  });
});

function render(route) {
  let html = template;
  const url = `${ORIGIN}${route.path}`;
  const image = route.image?.startsWith('http') ? route.image : `${ORIGIN}${route.image || ''}`;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?>/,
    `<meta name="description" content="${esc(route.description)}" />`,
  );
  html = html.replace(/<link rel="canonical"[\s\S]*?>/, `<link rel="canonical" href="${url}" />`);
  html = html.replace(
    /<meta property="og:title"[\s\S]*?>/,
    `<meta property="og:title" content="${esc(route.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?>/,
    `<meta property="og:description" content="${esc(route.description)}" />`,
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"/,
    `<meta property="og:type" content="${route.type || 'website'}"`,
  );

  const extra = [
    `<meta property="og:url" content="${url}" />`,
    image ? `<meta property="og:image" content="${image}" />` : '',
    image ? `<meta name="twitter:image" content="${image}" />` : '',
    route.jsonLd ? `<script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${extra}\n  </head>`);
  return html;
}

let count = 0;
for (const route of routes) {
  const html = render(route);
  const outDir = route.path === '/' ? DIST : path.join(DIST, route.path.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  count += 1;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url>\n    <loc>${ORIGIN}${r.path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

const robots = `User-agent: *
Allow: /
Disallow: /studio

Sitemap: ${ORIGIN}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');

fs.writeFileSync(path.join(DIST, '_redirects'), '/* /index.html 200\n', 'utf8');

console.log(`[gen-seo] 生成 ${count} 个路由页面 + sitemap.xml + robots.txt`);
if (IS_PLACEHOLDER) {
  console.log('[gen-seo] 提示：还没有设置 VITE_SITE_ORIGIN，canonical 与 sitemap 里是占位域名，上线前请替换。');
}
