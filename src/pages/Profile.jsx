const stats = [
  { label: 'Total Orders', value: '128'    },
  { label: 'Total Spent',  value: '$4,280' },
  { label: 'Wishlist',     value: '34'     },
  { label: 'Reviews',      value: '19'     },
]

export default function Profile() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '700px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#f1f5f9', margin: 0 }}>Profile</h2>

      {/* Profile Card */}
      <div className="flex-responsive" style={{
        backgroundColor: '#1a2035', border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px', padding: '24px',
        display: 'flex', alignItems: 'center', gap: '24px',
      }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '16px',
          background: 'linear-gradient(135deg, #4fd1c5, #9f7aea)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '28px', fontWeight: '800', color: 'white', flexShrink: 0,
        }}>JD</div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#f1f5f9', margin: '0 0 4px' }}>John Doe</h3>
          <p style={{ fontSize: '13px', color: '#94a3b8', margin: '0 0 4px' }}>john.doe@example.com</p>
          <p style={{ fontSize: '12px', color: '#475569', margin: 0 }}>Member since Jan 2024</p>
        </div>
        <button style={{
          padding: '8px 16px', borderRadius: '12px',
          backgroundColor: 'rgba(79,209,197,0.1)', color: '#4fd1c5',
          border: 'none', fontSize: '13px', fontWeight: '600',
          cursor: 'pointer', fontFamily: 'inherit',
        }}>Edit Profile</button>
      </div>

      {/* Stats */}
      <div className="grid-responsive-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        {stats.map(s => (
          <div key={s.label} style={{
            backgroundColor: '#1a2035', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px', padding: '16px', textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#4fd1c5' }}>{s.value}</div>
            <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div style={{
        backgroundColor: '#1a2035', border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px', padding: '24px',
      }}>
        <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', margin: '0 0 20px' }}>Personal Information</h4>
        <div className="grid-responsive-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[
            { label: 'Full Name',  value: 'John Doe'               },
            { label: 'Username',   value: '@johndoe'               },
            { label: 'Email',      value: 'john.doe@example.com'   },
            { label: 'Phone',      value: '+1 (555) 000-1234'      },
            { label: 'Location',   value: 'New York, USA'          },
            { label: 'Joined',     value: 'January 15, 2024'       },
          ].map(f => (
            <div key={f.label}>
              <p style={{ fontSize: '11px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600', margin: '0 0 4px' }}>{f.label}</p>
              <p style={{ fontSize: '13.5px', color: '#e2e8f0', fontWeight: '500', margin: 0 }}>{f.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}