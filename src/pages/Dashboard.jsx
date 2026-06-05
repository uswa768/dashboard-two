import StatCard from '../components/StatCard'
import TopProducts from '../components/TopProducts'
import LevelChart from '../components/LevelChart'
import VisitorChart from '../components/VisitorChart'
import { AreaChart, Area, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const stats = [
  { icon: '💰', value: '$5k',  label: 'Total Sales',  change: '+10% from yesterday', positive: true },
  { icon: '🧾', value: '500',  label: 'Total Order',  change: '+8% from yesterday',  positive: true },
  { icon: '📦', value: '9',    label: 'Product Sold', change: '+2% from yesterday',  positive: true },
  { icon: '👤', value: '12',   label: 'New Customer', change: '+3% from yesterday',  positive: true },
]

const cfData = [
  { lm: 30, tm: 50 }, { lm: 50, tm: 65 }, { lm: 40, tm: 55 },
  { lm: 70, tm: 85 }, { lm: 55, tm: 70 }, { lm: 80, tm: 95 },
  { lm: 65, tm: 75 }, { lm: 90, tm: 100 },
]

function CustomerFulfilment() {
  return (
    <div style={{
      flex: 1, minWidth: 0,
      backgroundColor: '#1a2035',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px', padding: '20px',
    }}>
      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', marginBottom: '12px', marginTop: 0 }}>
        Customer Fulfilment
      </h3>
      <ResponsiveContainer width="100%" height={90}>
        <AreaChart data={cfData} margin={{ top: 5, right: 5, left: -40, bottom: 0 }}>
          <defs>
            <linearGradient id="lmG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9f7aea" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#9f7aea" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="tmG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4fd1c5" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#4fd1c5" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <YAxis hide />
          <Tooltip
            contentStyle={{ backgroundColor: '#1e2640', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Area type="monotone" dataKey="lm" stroke="#9f7aea" strokeWidth={2} fill="url(#lmG)" dot={false} name="Last Month" />
          <Area type="monotone" dataKey="tm" stroke="#4fd1c5" strokeWidth={2} fill="url(#tmG)" dot={false} name="This Month" />
        </AreaChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', gap: '16px', marginTop: '10px', fontSize: '11.5px', color: '#94a3b8' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#9f7aea', display: 'inline-block' }} />
          Last Month <strong style={{ color: '#e2e8f0', marginLeft: '4px' }}>$4,087</strong>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4fd1c5', display: 'inline-block' }} />
          This Month <strong style={{ color: '#e2e8f0', marginLeft: '4px' }}>$5,506</strong>
        </span>
      </div>
    </div>
  )
}

function Earnings() {
  const r = 52, circ = 2 * Math.PI * r, dash = circ * 0.8
  return (
    <div style={{
      flex: 1, minWidth: 0,
      backgroundColor: '#1a2035',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px', padding: '20px',
      display: 'flex', alignItems: 'center', gap: '16px',
    }}>
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', margin: 0 }}>Earnings</h3>
        <p style={{ fontSize: '11px', color: '#475569', margin: '2px 0 0' }}>Total Expense</p>
        <p style={{ fontSize: '22px', fontWeight: '700', color: '#4fd1c5', margin: '4px 0' }}>$6,078.76</p>
        <p style={{ fontSize: '11.5px', color: '#94a3b8', lineHeight: 1.4, margin: 0 }}>
          Profit is 48% More than last Month
        </p>
      </div>
      <div style={{ width: '108px', height: '108px', flexShrink: 0 }}>
        <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%' }}>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
          <circle cx="60" cy="60" r={r} fill="none" stroke="#4fd1c5" strokeWidth="10"
            strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
            transform="rotate(-210 60 60)" />
          <text x="60" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="700" fontFamily="DM Sans, sans-serif">80%</text>
        </svg>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Row 1 */}
      <div className="flex-responsive" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <div style={{
          flex: '2.4', minWidth: 0,
          backgroundColor: '#1a2035',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px', padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#f1f5f9', margin: 0 }}>Today's Sales</h3>
            <span style={{ fontSize: '11.5px', color: '#475569' }}>Sales Summary</span>
          </div>
          <div className="stat-grid-responsive" style={{ display: 'flex', gap: '10px' }}>
            {stats.map(s => <StatCard key={s.label} {...s} />)}
          </div>
        </div>
        <LevelChart />
      </div>

      {/* Row 2 */}
      <div className="flex-responsive" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <TopProducts />
        <CustomerFulfilment />
      </div>

      {/* Row 3 */}
      <div className="flex-responsive" style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <Earnings />
        <VisitorChart />
      </div>

    </div>
  )
}