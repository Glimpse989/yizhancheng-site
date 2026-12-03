export default function BodyBlocks({ blocks }) {
  return (
    <div className="article__body">
      {blocks.map((b, i) => {
        const key = `${b.t}-${i}`;
        if (b.t === 'p') return <p key={key}>{b.x}</p>;
        if (b.t === 'quote') return <blockquote key={key} className="quote">{b.x}</blockquote>;
        if (b.t === 'list')
          return (
            <ul key={key} className="list-steps">
              {b.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          );
        if (b.t === 'img')
          return (
            <figure key={key} className="figure">
              <img src={b.src} alt={b.caption || ''} loading="lazy" decoding="async" />
              {b.caption && <figcaption>{b.caption}</figcaption>}
            </figure>
          );
        return null;
      })}
    </div>
  );
}
