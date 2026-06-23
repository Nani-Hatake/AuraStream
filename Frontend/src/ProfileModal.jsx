import React from 'react'
import { DUMMY_USER, ALL_TRACKS } from './data.js'

function ProfileModal({ onClose, navigate }) {
  const totalPlays = ALL_TRACKS.reduce((s, t) => s + t.stream_count, 0)

  function goSettings() {
    onClose()
    if (navigate) navigate('settings')
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="profile-modal" onClick={e => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose} title="Close">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>

        <div className="pm-header">
          <div className="pm-avatar">{DUMMY_USER.avatar}</div>
          <div className="pm-identity">
            <h2 className="pm-name">{DUMMY_USER.name}</h2>
            <p className="pm-email">{DUMMY_USER.email}</p>
            <span className="pm-badge">{DUMMY_USER.plan} Plan</span>
          </div>
        </div>

        <div className="pm-stats">
          <div className="pm-stat">
            <span className="pm-stat-val">{ALL_TRACKS.length}</span>
            <span className="pm-stat-lbl">Tracks</span>
          </div>
          <div className="pm-stat">
            <span className="pm-stat-val">{DUMMY_USER.liked}</span>
            <span className="pm-stat-lbl">Liked</span>
          </div>
          <div className="pm-stat">
            <span className="pm-stat-val">{Math.round(totalPlays / 1000)}k</span>
            <span className="pm-stat-lbl">Total Plays</span>
          </div>
          <div className="pm-stat">
            <span className="pm-stat-val">3</span>
            <span className="pm-stat-lbl">Playlists</span>
          </div>
        </div>

        <div className="pm-info-row">
          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
            <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
          </svg>
          <span>Member since {DUMMY_USER.joined}</span>
        </div>

        <div className="pm-actions">
          <button className="pm-btn pm-btn--primary" onClick={goSettings}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
            Edit Profile
          </button>

          <button className="pm-btn pm-btn--secondary" onClick={goSettings}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M19.14 12.94a7.07 7.07 0 0 0 .06-.94 7.07 7.07 0 0 0-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.02 7.02 0 0 0-1.62-.94l-.36-2.54A.484.484 0 0 0 14 2h-4a.484.484 0 0 0-.48.41l-.36 2.54a7.12 7.12 0 0 0-1.62.94l-2.39-.96a.476.476 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58a7.2 7.2 0 0 0-.07.94 7.2 7.2 0 0 0 .07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.13.22.41.3.59.22l2.39-.96c.5.35 1.04.65 1.62.94l.36 2.54c.05.24.27.41.48.41h4c.24 0 .44-.17.47-.41l.36-2.54a7.12 7.12 0 0 0 1.62-.94l2.39.96a.476.476 0 0 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"/>
            </svg>
            Settings
          </button>

          <button className="pm-btn pm-btn--ghost" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
            Log Out
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProfileModal
