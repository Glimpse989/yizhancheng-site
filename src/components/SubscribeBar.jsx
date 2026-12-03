import { useState } from 'react';
import { social } from '../content/site';

const KEY = 'manman:subscribers';

export default function SubscribeBar() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ status: 'idle', message: '' });

  function submit(e) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setState({ status: 'error', message: '这个邮箱看起来不太对，再检查一下？' });
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!list.includes(value)) list.push(value);
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      /* 存不下也不影响填写 */
    }
    setState({ status: 'ok', message: '邮箱已经记在这台设备上。自动发信还没接通，接好之后我会一次性通知你。' });
    setEmail('');
  }

  return (
    <section className="subscribe-bar" data-component="subscribe">
      <div>
        <h2 className="subscribe-bar__title">想第一时间看到新的画？</h2>
        <p className="subscribe-bar__text">大概每两周一记。不推销，不刷屏，只有画和写坏的那些。</p>
        <div className="subscribe-bar__social">
          {social.map((s, i) => (
            <span key={s.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              {i > 0 && <span className="subscribe-bar__dot">·</span>}
              <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {s.label}
              </a>
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="subscribe-bar__form">
          <label htmlFor="subscribe-email" className="field__label" style={{ display: 'none' }}>
            邮箱
          </label>
          <input
            id="subscribe-email"
            className="input"
            type="email"
            placeholder="你的邮箱"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state.status !== 'idle') setState({ status: 'idle', message: '' });
            }}
            aria-label="你的邮箱"
          />
          <button type="submit" className="btn btn--primary">
            订阅
          </button>
        </div>
        {state.status === 'error' && (
          <p className="form-error" role="alert">
            {state.message}
          </p>
        )}
        {state.status === 'ok' && <p className="form-hint">{state.message}</p>}
      </form>
    </section>
  );
}
