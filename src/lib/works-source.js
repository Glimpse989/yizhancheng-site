import { useEffect, useState } from 'react';
import { api } from './api';
import { works as staticWorks } from '../content/works';

function toBlocks(text) {
  return String(text || '')
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((x) => ({ t: 'p', x }));
}

export function normalizeWork(row) {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category || '色彩练习',
    medium: row.medium || '',
    size: row.size_text || '',
    spent: row.spent || '',
    date: row.date,
    cover: row.cover_url,
    alt: row.title,
    oneLine: row.one_line || '',
    body: toBlocks(row.body),
    source: 'db',
  };
}

// 静态内容 + 发布台发布的作品合并；接口不可用时只用静态内容。
export function useWorks() {
  const [items, setItems] = useState(staticWorks);

  useEffect(() => {
    let alive = true;
    api.works().then((res) => {
      if (!alive) return;
      if (!res.ok || !res.data || !Array.isArray(res.data.works) || !res.data.works.length) return;
      const fromDb = res.data.works.map(normalizeWork);
      const seen = new Set(fromDb.map((w) => w.slug));
      // 发布台的与静态的合并后统一按日期倒序：日期即顺序
      setItems(
        [...fromDb, ...staticWorks.filter((w) => !seen.has(w.slug))].sort((a, b) =>
          String(b.date).localeCompare(String(a.date))
        )
      );
    });
    return () => {
      alive = false;
    };
  }, []);

  return items;
}

export function findNeighbours(list, slug) {
  const i = list.findIndex((w) => w.slug === slug);
  return {
    prev: i > 0 ? list[i - 1] : null,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : null,
  };
}
