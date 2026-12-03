import { Link } from 'react-router-dom';
import { formatDate } from '../lib/utils';

export default function ArtworkCard({ work }) {
  return (
    <Link to={`/gallery/${work.slug}`} className="art-card">
      <div className="art-card__media">
        <img src={work.cover} alt={work.alt} loading="lazy" decoding="async" />
      </div>
      <div className="art-card__body">
        <h3 className="art-card__title">{work.title}</h3>
        <p className="art-card__meta">
          {work.category} · {formatDate(work.date)}
        </p>
      </div>
    </Link>
  );
}
