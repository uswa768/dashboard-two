export default function StatCard({ icon, value, label, change, positive }) {
  return (
    <div style={{
      flex: 1, minWidth: 0,
      backgroundColor: '#1a2035',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '12px',
      padding: '14px',
      display: 'flex', alignItems: 'flex-start', gap: '12px',
      transition: 'all 0.2s',
      cursor: 'default',
    }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: '12px',
        backgroundColor: 'rgba(79,209,197,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '19px', fontWeight: '700', color: '#f1f5f9', lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</div>
        <div style={{ fontSize: '11px', fontWeight: '500', marginTop: '4px', color: positive ? '#4fd1c5' : '#fc8181' }}>
          {positive ? '▲' : '▼'} {change}
        </div>
      </div>
    </div>
  )
}