import { Link } from 'react-router-dom';

const cols = [
  { title: 'Shop', links: [['/store', 'All Gear'], ['/category/helmets', 'Helmets'], ['/category/riding-gear', 'Riding Gear'], ['/category/luggage', 'Luggage']] },
  { title: 'Brands', links: [['/brand/axor', 'Axor'], ['/brand/smk', 'SMK'], ['/brand/viaterra', 'Viaterra'], ['/brand/shad', 'SHAD']] },
  { title: 'Support', links: [['/track', 'Track Order'], ['/shipping', 'Shipping'], ['/returns', 'Returns'], ['/contact', 'Contact']] },
];

export default function Footer() {
  return (
    <footer
      style={{
        padding: 'var(--sp-10) 0 var(--sp-6)',
        borderTop: '1px solid var(--border)',
        marginTop: 'var(--sp-11)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) repeat(3, minmax(0, 1fr))',
            gap: 'var(--sp-8)',
            marginBottom: 'var(--sp-9)',
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 600,
                fontSize: 'var(--fs-display-m)',
                letterSpacing: 'var(--tr-display-m)',
                marginBottom: 'var(--sp-4)',
              }}
            >
              MotoPark
            </div>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '40ch' }}>
              Genuine motorcycle gear. Picked by riders, shipped from Visakhapatnam across India.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="caption" style={{ marginBottom: 'var(--sp-4)' }}>{col.title}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--sp-3)' }}>
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} style={{ color: 'var(--fg-muted)' }}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 'var(--sp-5)',
            borderTop: '1px solid var(--border)',
            color: 'var(--fg-dim)',
          }}
          className="micro"
        >
          <div>© {new Date().getFullYear()} MotoPark · Visakhapatnam</div>
          <div>Est. 2020</div>
        </div>
      </div>
    </footer>
  );
}
