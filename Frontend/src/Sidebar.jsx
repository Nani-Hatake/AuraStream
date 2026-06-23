import React from 'react'

const NAV = [
  {
    id: 'home', label: 'Home',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
  },
  {
    id: 'library', label: 'Library',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>
  },
  {
    id: 'artists', label: 'Artists',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
  },
  {
    id: 'playlists', label: 'Playlists',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18A2.99 2.99 0 0 0 15 14c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3V8h3V6h-4z"/></svg>
  },
  {
    id: 'settings', label: 'Settings',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94a7.07 7.07 0 0 0 .06-.94 7.07 7.07 0 0 0-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.02 7.02 0 0 0-1.62-.94l-.36-2.54A.484.484 0 0 0 14 2h-4a.484.484 0 0 0-.48.41l-.36 2.54a7.12 7.12 0 0 0-1.62.94l-2.39-.96a.476.476 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58a7.2 7.2 0 0 0-.07.94 7.2 7.2 0 0 0 .07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32a.49.49 0 0 0 .59.22l2.39-.96c.5.35 1.04.65 1.62.94l.36 2.54c.05.24.27.41.48.41h4c.24 0 .44-.17.47-.41l.36-2.54a7.12 7.12 0 0 0 1.62-.94l2.39.96a.476.476 0 0 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"/></svg>
  },
]

function Sidebar({ activePage, navigate }) {
  return (
    <aside className="sidebar">
      <div className="sb-logo">
        <div className="sb-logo-mark">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm4.93 7.44a.5.5 0 0 1-.2.68c-2.72 1.58-6.13 1.94-10.15 1.06a.5.5 0 1 1 .19-.95c3.7.8 6.88.48 9.36-1 .23-.14.57-.06.8.21zm1.31 2.86a.63.63 0 0 1-.25.86c-3.12 1.82-7.88 2.35-11.57 1.28a.625.625 0 1 1 .63-1.05c3.38.96 7.72.47 10.53-1.22.3-.18.66-.08.66.13zm.12 2.74a.75.75 0 0 1-.3 1.02c-2.65 1.54-5.96 1.88-9.88 1.03a.75.75 0 1 1 .3-1.47c3.58.78 6.57.45 8.84-.92.35-.2.79-.08 1.04.34z"/>
          </svg>
        </div>
      </div>

      <nav className="sb-nav">
        {NAV.map(item => (
          <button
            key={item.id}
            className={`sb-btn${activePage === item.id ? ' sb-btn--active' : ''}`}
            onClick={() => navigate(item.id)}
            title={item.label}
          >
            <span className="sb-icon">{item.icon}</span>
            <span className="sb-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
