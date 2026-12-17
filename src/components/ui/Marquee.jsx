// Endless horizontal strip of menu names. Duplicated so the loop is seamless.
export default function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((text, i) => (
          <span key={i}>
            {text} <em>✦</em>
          </span>
        ))}
      </div>
    </div>
  );
}
