import { Link } from 'react-router-dom';
import { site, social, nav } from '../content/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" data-component="site-footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">{site.name}</p>
          <p className="footer__desc">{site.tagline}。</p>
        </div>

        <div className="footer__col">
          <h3>看看</h3>
          <ul className="footer__links">
            {nav.slice(0, 4).map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>更多</h3>
          <ul className="footer__links">
            <li>
              <Link to="/contact">约稿与合作</Link>
            </li>
            <li>
              <Link to="/novel-commission">小说插画</Link>
            </li>
            <li>
              <Link to="/studio">发布台</Link>
            </li>
            <li>
              <Link to="/community">留言墙</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>找到我</h3>
          <ul className="footer__links">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} rel="noopener noreferrer" target={s.href.startsWith('http') ? '_blank' : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
            {site.email && (
              <li>
                <Link to="/contact" title="邮箱地址写在「约稿合作」页里">
                  邮箱
                </Link>
              </li>
            )}
            {!social.length && !site.email && (
              <li>
                <Link to="/community">留言墙</Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {year} {site.name} · 画与字
        </span>
        <span>本站内容为个人学习记录，未经许可请勿商用</span>
      </div>
    </footer>
  );
}
