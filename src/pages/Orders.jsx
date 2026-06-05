const orders = [
  { id: '#ORD-001', product: 'Home Decore Range',     customer: 'Alice Johnson', date: 'Apr 20, 2025', amount: '$240.00', status: 'Delivered'  },
  { id: '#ORD-002', product: 'Disney Princess Dress', customer: 'Bob Smith',    date: 'Apr 19, 2025', amount: '$89.99',  status: 'Pending'    },
  { id: '#ORD-003', product: 'Bathroom Essentials',   customer: 'Carol White',  date: 'Apr 18, 2025', amount: '$55.50',  status: 'Processing' },
  { id: '#ORD-004', product: 'Apple Smartwatch',      customer: 'David Lee',    date: 'Apr 17, 2025', amount: '$399.00', status: 'Delivered'  },
  { id: '#ORD-005', product: 'Home Decore Range',     customer: 'Eva Green',    date: 'Apr 16, 2025', amount: '$185.00', status: 'Cancelled'  },
  { id: '#ORD-006', product: 'Bathroom Essentials',   customer: 'Frank Brown',  date: 'Apr 15, 2025', amount: '$72.00',  status: 'Delivered'  },
]

const statusStyles = {
  Delivered:  { color: '#4fd1c5', bg: 'rgba(79,209,197,0.1)'   },
  Pending:    { color: '#f6ad55', bg: 'rgba(246,173,85,0.1)'   },
  Processing: { color: '#9f7aea', bg: 'rgba(159,122,234,0.1)'  },
  Cancelled:  { color: '#fc8181', bg: 'rgba(252,129,129,0.1)'  },
}

export default function Orders() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#f1f5f9', margin: 0 }}>Orders</h2>
      <div style={{
        backgroundColor: '#1a2035',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px', overflow: 'hidden',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '600px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Order ID', 'Product', 'Customer', 'Date', 'Amount', 'Status'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '14px 20px',
                    fontSize: '11.5px', color: '#475569',
                    fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => {
                const s = statusStyles[o.status]
                return (
                  <tr key={o.id} style={{ borderBottom: i < orders.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td style={{ padding: '14px 20px', color: '#4fd1c5', fontWeight: '600' }}>{o.id}</td>
                    <td style={{ padding: '14px 20px', color: '#e2e8f0' }}>{o.product}</td>
                    <td style={{ padding: '14px 20px', color: '#94a3b8' }}>{o.customer}</td>
                    <td style={{ padding: '14px 20px', color: '#475569' }}>{o.date}</td>
                    <td style={{ padding: '14px 20px', color: '#e2e8f0', fontWeight: '600' }}>{o.amount}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        padding: '4px 10px', borderRadius: '8px',
                        fontSize: '11.5px', fontWeight: '600',
                        color: s.color, backgroundColor: s.bg,
                      }}>{o.status}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}