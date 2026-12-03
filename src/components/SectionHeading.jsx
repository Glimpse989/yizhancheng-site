export default function SectionHeading({ eyebrow, title, aside, action }) {
  return (
    <div className="heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="heading__title">{title}</h2>
      </div>
      {aside && <p className="heading__aside">{aside}</p>}
      {action}
    </div>
  );
}
