export default function Navbar({ onToggleSidebar }) {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 24px',
      backgroundColor: '#161b27',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      gap: '16px',
      flexShrink: 0,
    }}>
      {/* Hamburger Menu Toggle */}
      <button className="menu-toggle-btn" onClick={onToggleSidebar} aria-label="Toggle Sidebar">
        ☰
      </button>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        backgroundColor: '#1a2035',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '12px',
        padding: '8px 16px',
        flex: 1, maxWidth: '420px',
      }}>
        <span style={{ fontSize: '14px', opacity: 0.5 }}>🔍</span>
        <input
          type="text"
          placeholder="Search here..."
          style={{
            background: 'transparent', border: 'none', outline: 'none',
            color: '#cbd5e1', fontSize: '13.5px', width: '100%',
            fontFamily: 'inherit',
          }}
        />
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Bell */}
        <button style={{
          position: 'relative',
          width: '36px', height: '36px',
          backgroundColor: '#1a2035',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: '16px',
        }}>
          <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.778 11.8665L13.141 8.84434V5.69768C13.141 2.55597 10.585 0 7.44333 0C4.30162 0 1.74565 2.55597 1.74565 5.69768V8.84434L0.108618 11.8665C0.0343797 12.0035 -0.00298452 12.1575 0.000186238 12.3133C0.00335699 12.4691 0.0469539 12.6214 0.126705 12.7553C0.206456 12.8892 0.319626 13.0001 0.455125 13.0771C0.590625 13.1542 0.743805 13.1946 0.899658 13.1946H4.1584C4.14931 13.2943 4.14471 13.3944 4.14464 13.4945C4.14464 14.3694 4.49217 15.2084 5.11079 15.827C5.72941 16.4456 6.56844 16.7932 7.4433 16.7932C8.31816 16.7932 9.15718 16.4456 9.7758 15.827C10.3944 15.2084 10.742 14.3694 10.742 13.4945C10.742 13.3933 10.7371 13.2934 10.7282 13.1946H13.9869C14.1428 13.1946 14.2959 13.1541 14.4314 13.0771C14.5669 13.0001 14.68 12.8892 14.7598 12.7553C14.8395 12.6214 14.8831 12.4691 14.8863 12.3133C14.8894 12.1575 14.8522 12.0035 14.778 11.8665ZM9.54248 13.4945C9.54272 13.783 9.48349 14.0684 9.3685 14.333C9.25351 14.5975 9.08522 14.8356 8.87414 15.0322C8.66306 15.2288 8.41372 15.3798 8.14168 15.4758C7.86964 15.5718 7.58073 15.6106 7.293 15.59C7.00527 15.5693 6.72488 15.4896 6.46934 15.3557C6.2138 15.2219 5.98859 15.0368 5.80777 14.812C5.62694 14.5873 5.49439 14.3276 5.41838 14.0493C5.34236 13.7711 5.32452 13.4801 5.36597 13.1946H9.52066C9.53508 13.2939 9.54237 13.3942 9.54248 13.4945ZM1.40312 11.9951L2.94516 9.14834V5.69768C2.94516 4.50469 3.41908 3.36057 4.26265 2.517C5.10622 1.67342 6.25035 1.19951 7.44333 1.19951C8.63632 1.19951 9.78045 1.67342 10.624 2.517C11.4676 3.36057 11.9415 4.50469 11.9415 5.69768V9.14834L13.4835 11.9951H1.40312Z" fill="white" />
          </svg>

          <span style={{
            position: 'absolute', top: '-4px', right: '-4px',
            width: '16px', height: '16px',
            backgroundColor: '#fc8181', color: 'white',
            fontSize: '9px', fontWeight: '700',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'inherit',
          }}>3</span>
        </button>

        {/* Avatar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          backgroundColor: '#1a2035',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '20px',
          padding: '4px 12px 4px 4px',
          cursor: 'pointer',
        }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #4fd1c5, #9f7aea)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '11px', fontWeight: '700',
          }}>JD</div>
          <span style={{ color: '#94a3b8', fontSize: '11px' }}>▾</span>
        </div>
      </div>
    </header>
  )
}