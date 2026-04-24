const products = [
  { rank: '01', name: 'Home Decore Range',     popularity: 78, sales: '46%', color: '#f6ad55' },
  { rank: '02', name: 'Disney Princess Dress', popularity: 52, sales: '17%', color: '#4fd1c5' },
  { rank: '03', name: 'Bathroom Essentials',   popularity: 60, sales: '19%', color: '#63b3ed' },
  { rank: '04', name: 'Apple Smartwatch',      popularity: 68, sales: '29%', color: '#fc8181' },
]

export default function TopProducts() {
  return (
    <div style={{
      flex: '1.4', minWidth: 0,
      backgroundColor: '#1a2035',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px',
      padding: '20px',
    }}>
      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', marginBottom: '16px', marginTop: 0 }}>
        Top Products
      </h3>

      {/* Header */}
      <div style={{
        display: 'grid', gridTemplateColumns: '32px 1fr 120px 52px',
        gap: '8px', fontSize: '11px', color: '#475569', fontWeight: '500',
        paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <span>#</span><span>Name</span><span>Popularity</span><span style={{ textAlign: 'right' }}>Sales</span>
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
        {products.map(p => (
          <div key={p.rank} style={{
            display: 'grid', gridTemplateColumns: '32px 1fr 120px 52px',
            gap: '8px', alignItems: 'center',
          }}>
            <span style={{ fontSize: '12px', color: '#475569', fontWeight: '600' }}>{p.rank}</span>
            <span style={{ fontSize: '13px', color: '#e2e8f0', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
            <div style={{ height: '5px', backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${p.popularity}%`, background: p.color, borderRadius: '4px', transition: 'width 0.7s ease' }} />
            </div>
            <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'right', color: p.color }}>{p.sales}</span>
          </div>
        ))}
      </div>
    </div>
  )
}