import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, script, align = 'left' }) {
  return (
    <Reveal className={`section-heading ${align === 'center' ? 'is-center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display">{title}</h2>
      {script && <p className="script">{script}</p>}
    </Reveal>
  );
}
