import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { nav, site } from '../content/site';
import ThemeToggle from './ThemeToggle';

const navLinks = nav.filter((item) => !item.cta);
const cta = nav.find((item) => item.cta);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} data-component="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label={`${site.name} 首页`}>
          <span className="brand__name">{site.name}</span>
          <span className="brand__sub">YIZHANCHENG</span>
        </Link>

        <nav className="nav" aria-label="主导航">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          {cta && (
            <NavLink
              to={cta.to}
              className={({ isActive }) => `nav__cta${isActive ? ' is-active' : ''}`}
            >
              {cta.label}
            </NavLink>
          )}
          <ThemeToggle />
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-label={open ? '关闭菜单' : '打开菜单'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>
      </div>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="站点菜单">
          <div className="drawer__backdrop" onClick={() => setOpen(false)} />
          <div className="drawer__panel">
            <div className="drawer__head">
              <span className="brand__name">{site.name}</span>
              <button type="button" className="menu-btn" aria-label="关闭菜单" onClick={() => setOpen(false)}>
                <X size={22} strokeWidth={1.6} />
              </button>
            </div>
            <ul className="drawer__list">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              {cta && (
                <li className="drawer__cta">
                  <NavLink to={cta.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    {cta.label}
                  </NavLink>
                </li>
              )}
              <li className="drawer__utility">
                <NavLink to="/studio" className={({ isActive }) => (isActive ? 'is-active' : '')}>
                  发布台
                </NavLink>
              </li>
            </ul>
            <div className="drawer__foot">
              <p className="meta">{site.tagline}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
