import { useEffect, useState } from 'react';

const KEY = 'manman:theme';

function readStored() {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'lilac' || v === 'blue') return 'lilac';
  } catch {
    /* 隐私模式下忽略 */
  }
  return null;
}

function currentTheme() {
  if (typeof document === 'undefined') return 'warm';
  return document.documentElement.dataset.theme === 'lilac' ? 'lilac' : 'warm';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => readStored() || currentTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* 隐私模式下忽略 */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'lilac' ? '#f4f0f7' : '#f8f3e9');
  }, [theme]);

  const isLilac = theme === 'lilac';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(isLilac ? 'warm' : 'lilac')}
      aria-pressed={isLilac}
      aria-label={isLilac ? '当前淡紫，点一下换成暖沙' : '当前暖沙，点一下换成淡紫'}
      title={isLilac ? '当前：淡紫 · 换成暖沙' : '当前：暖沙 · 换成淡紫'}
    >
      <span
        className={`theme-toggle__dot theme-toggle__dot--warm${isLilac ? '' : ' is-on'}`}
        aria-hidden="true"
      />
      <span
        className={`theme-toggle__dot theme-toggle__dot--lilac${isLilac ? ' is-on' : ''}`}
        aria-hidden="true"
      />
      <span className="theme-toggle__label">{isLilac ? '淡紫' : '暖沙'}</span>
    </button>
  );
}
