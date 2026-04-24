import Dashboard from "../assets/Icons/SideIcons/Dashboard.svg"
import Profile from "../assets/Icons/SideIcons/Profile.svg"
import Leaderboard from "../assets/Icons/SideIcons/Leaderboard.svg"
import Product from "../assets/Icons/SideIcons/Product.svg"
import Order from "../assets/Icons/SideIcons/Order.svg"
import SaleReport from "../assets/Icons/SideIcons/SaleReport.svg"
import Message from "../assets/Icons/SideIcons/Message.svg"
import Setting from "../assets/Icons/SideIcons/Setting.svg"
import Favourite from "../assets/Icons/SideIcons/Favourite.svg"
import History from "../assets/Icons/SideIcons/History.svg"
import Signout from "../assets/Icons/SideIcons/Signout.svg"

const navItems = [
  { id: 'dashboard',   label: 'Dashboard',   icon: Dashboard },
  { id: 'profile',     label: 'Profile',     icon: Profile },
  { id: 'leaderboard', label: 'Leaderboard', icon: Leaderboard },
  { id: 'product',     label: 'Product',     icon: Product },
  { id: 'order',       label: 'Order',       icon: Order },
  { id: 'sale-report', label: 'Sale Report', icon: SaleReport },
  { id: 'message',     label: 'Message',     icon: Message },
  { id: 'setting',     label: 'Setting',     icon: Setting },
  { id: 'favourite',   label: 'Favourite',   icon: Favourite },
  { id: 'history',     label: 'History',     icon: History },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside style={{
      width: '200px',
      minWidth: '200px',
      backgroundColor: '#161b27',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 12px',
      gap: '4px',
      height: '100vh',
      overflowY: 'auto',
    }}>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '10px 14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '13.5px',
              fontWeight: '500',
              textAlign: 'left',
              width: '100%',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
              backgroundColor: activePage === item.id ? 'rgba(79,209,197,0.1)' : 'transparent',
              color: activePage === item.id ? '#4fd1c5' : '#94a3b8',
            }}
            onMouseEnter={e => {
              if (activePage !== item.id) {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.color = '#e2e8f0'
              }
            }}
            onMouseLeave={e => {
              if (activePage !== item.id) {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#94a3b8'
              }
            }}
          >
            <img
              src={item.icon}
              alt={item.label}
              width="18"
              height="18"
              style={{
                flexShrink: 0,
                opacity: activePage === item.id ? 1 : 0.5,
                filter: activePage === item.id
                  ? 'invert(74%) sepia(44%) saturate(400%) hue-rotate(130deg)'
                  : 'invert(60%)',
                transition: 'all 0.2s',
              }}
            />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Signout */}
      <button
        onClick={() => {}}
        style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '10px 14px', borderRadius: '12px',
          border: 'none', cursor: 'pointer',
          fontSize: '13.5px', fontWeight: '500',
          textAlign: 'left', width: '100%',
          backgroundColor: 'transparent', color: '#4a5568',
          fontFamily: 'inherit', marginTop: '8px', transition: 'all 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = '#fc8181'
          e.currentTarget.style.backgroundColor = 'rgba(252,129,129,0.08)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = '#4a5568'
          e.currentTarget.style.backgroundColor = 'transparent'
        }}
      >
        <img
          src={Signout}
          alt="Signout"
          width="18"
          height="18"
          style={{ flexShrink: 0, opacity: 0.4, filter: 'invert(60%)' }}
        />
        <span>Signout</span>
      </button>
    </aside>
  )
}