const data = [
  { vol: 40, svc: 55 }, { vol: 65, svc: 45 }, { vol: 50, svc: 70 },
  { vol: 80, svc: 60 }, { vol: 45, svc: 75 }, { vol: 70, svc: 50 }, { vol: 55, svc: 65 },
]

export default function LevelChart() {
  return (
    <div style={{
      flex: 1, minWidth: 0,
      backgroundColor: '#1a2035',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px',
      padding: '20px',
      display: 'flex', flexDirection: 'column',
    }}>
      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', marginBottom: '12px', marginTop: 0 }}>Level</h3>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', flex: 1, height: '110px', padding: '8px 0' }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', flex: 1 }}>
            <div style={{
              flex: 1, borderRadius: '4px 4px 0 0',
              backgroundColor: 'rgba(79,209,197,0.7)',
              height: `${d.vol}%`, minHeight: '4px',
              transition: 'height 0.7s ease',
            }} />
            <div style={{
              flex: 1, borderRadius: '4px 4px 0 0',
              backgroundColor: 'rgba(79,209,197,0.2)',
              height: `${d.svc}%`, minHeight: '4px',
              transition: 'height 0.7s ease',
            }} />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', fontSize: '11.5px', color: '#94a3b8' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4fd1c5', display: 'inline-block' }} />
          Volume
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgba(79,209,197,0.3)', display: 'inline-block' }} />
          Service
        </span>
      </div>
    </div>
  )
}