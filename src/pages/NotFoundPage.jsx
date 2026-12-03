import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';

export default function NotFoundPage() {
  useSeo({
    title: '这一页没找到',
    description: '你要找的页面不在了，也许是地址打错了。',
    path: '/404',
    noindex: true,
  });

  return (
    <div className="container">
      <div className="notfound">
        <p className="notfound__code">404 · NOT FOUND</p>
        <h1>这一页没找到</h1>
        <p>可能是我还没画到这里，也可能是地址打错了一个字。</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            回首页
          </Link>
          <Link to="/gallery" className="btn btn--secondary">
            看作品
          </Link>
        </div>
      </div>
    </div>
  );
}
