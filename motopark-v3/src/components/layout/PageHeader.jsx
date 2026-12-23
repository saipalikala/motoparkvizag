import Reveal from '../motion/Reveal.jsx';

/**
 * Shared page header with eyebrow + title + optional lead paragraph.
 * Used on every non-home page for a consistent entry pattern.
 */
export default function PageHeader({ eyebrow, title, lead }) {
  return (
    <header
      className="mp-page-hero"
      style={{
        padding: 'calc(var(--sp-11) + var(--sp-7)) 0 var(--sp-8)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container" style={{ display: 'grid', gap: 'var(--sp-5)' }}>
        {eyebrow ? (
          <Reveal>
            <div className="caption" style={{ color: 'var(--accent)' }}>
              {eyebrow}
            </div>
          </Reveal>
        ) : null}
        <Reveal>
          <h1
            style={{
              fontSize: 'var(--fs-display-xl)',
              letterSpacing: 'var(--tr-display-xl)',
              maxWidth: '18ch',
            }}
          >
            {title}
          </h1>
        </Reveal>
        {lead ? (
          <Reveal>
            <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--fs-body-l)', maxWidth: '58ch' }}>
              {lead}
            </p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
