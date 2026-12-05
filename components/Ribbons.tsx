// Two crossed, endlessly scrolling bands. Decorative: the same words are listed for screen readers.
function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className={`ribbon-track ${reverse ? "is-reverse" : ""}`}>
      {loop.map((t, i) => (
        <span key={i} className="ribbon-item">
          {t}
          <span className="ribbon-star">✕</span>
        </span>
      ))}
    </div>
  );
}

export default function Ribbons({ top, bottom }: { top: string[]; bottom: string[] }) {
  return (
    <section className="ribbons" aria-label="Highlights">
      <ul className="sr-only">
        {[...top, ...bottom].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="ribbon ribbon-dark" aria-hidden="true">
        <Track items={bottom} reverse />
      </div>
      <div className="ribbon ribbon-orange" aria-hidden="true">
        <Track items={top} />
      </div>
    </section>
  );
}
