import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Product from './pages/Product'
import Order from './pages/Orders'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', position: 'relative' }}>
        {/* Mobile Sidebar Backdrop Overlay */}
        <div 
          className={`sidebar-overlay ${sidebarOpen ? 'sidebar-open' : ''}`} 
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar — fixed left column */}
        <Sidebar 
          activePage={activePage} 
          setActivePage={(page) => {
            setActivePage(page)
            setSidebarOpen(false) // Close sidebar drawer when page changes on mobile
          }} 
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Main content — takes remaining width */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          {/* Scrollable page area */}
          <main style={{ flex: 1, overflowY: 'auto', backgroundColor: '#0f1117', padding: '20px' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/product" element={<Product />} />
              <Route path="/order" element={<Order />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}