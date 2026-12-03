import { Link } from 'react-router-dom';
import { rules } from '../content/site';
import { useSeo } from '../lib/seo';
import CommentThread from '../components/CommentThread';

export default function CommunityPage() {
  useSeo({
    title: '交流',
    description: '一盏橙的留言墙：聊聊画、提具体的问题，或者说一句你也在学。',
    path: '/community',
    image: '/assets/images/work-glass-of-water.jpg',
  });

  return (
    <div>
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">交流</p>
          <h1 className="page-head__title">一面留白的墙</h1>
          <p className="page-head__lead">
            你想说什么都行：看到哪张想聊两句、问我一个具体的技法问题，或者只是告诉我你也在学。
          </p>
        </header>

        <div className="work__grid" style={{ alignItems: 'start' }}>
          <div>
            <CommentThread heading="写一句" hint="留言会直接贴在这面墙上。我不一定马上回，但都会看。" />
          </div>

          <aside>
            <div className="studio-panel">
              <div className="studio-panel__head">
                <h2 className="studio-panel__title">礼貌约定</h2>
                <span className="status-pill">守则</span>
              </div>
              <ul className="rules">
                {rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="studio-panel" style={{ marginTop: 16 }}>
              <h2 className="studio-panel__title">想私聊？</h2>
              <p className="body-sm soft" style={{ marginTop: 12, fontSize: 15 }}>
                约稿、买画、合作这类事，写得具体一点更容易聊下去；也可以先在墙上留一句。
              </p>
              <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn--secondary" style={{ height: 44 }}>
                  约稿与合作
                </Link>
                <Link to="/contact" className="btn btn--quiet" style={{ height: 44 }}>
                  写邮件（地址在约稿页）
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
