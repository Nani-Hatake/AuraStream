import React, { useState } from 'react'
import { DUMMY_USER } from './data.js'

function Toggle({ on, onChange }) {
  return (
    <button
      className={`toggle${on ? ' toggle--on' : ''}`}
      onClick={() => onChange(!on)}
      role="switch"
      aria-checked={on}
    >
      <span className="toggle-thumb" />
    </button>
  )
}

function SettingsPage({ navigate, onProfileClick }) {
  const [name,      setName]      = useState(DUMMY_USER.name)
  const [email,     setEmail]     = useState(DUMMY_USER.email)
  const [autoplay,  setAutoplay]  = useState(true)
  const [crossfade, setCrossfade] = useState(false)
  const [highQual,  setHighQual]  = useState(true)
  const [notifs,    setNotifs]    = useState(false)
  const [saved,     setSaved]     = useState(false)

  function handleSave(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page-view">
      <header className="topbar">
        <div className="topbar-nav">
          <button className="topbar-arrow" onClick={() => navigate('home')} title="Home">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
        </div>
        <div className="page-heading">
          <h1 className="page-title">Settings</h1>
          <span className="page-sub">Manage your account</span>
        </div>
        <button className="profile-avatar" onClick={onProfileClick}>AR</button>
      </header>

      <div className="page-body settings-body">
        <form className="settings-form" onSubmit={handleSave}>

          {/* Profile Section */}
          <section className="settings-section">
            <h2 className="settings-section-title">Profile</h2>

            <div className="settings-avatar-row">
              <div className="settings-avatar">
                {DUMMY_USER.avatar}
              </div>
              <div>
                <p className="settings-avatar-name">{name}</p>
                <p className="settings-avatar-sub">{DUMMY_USER.plan} Plan · Member since {DUMMY_USER.joined}</p>
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">Display Name</label>
              <input
                className="settings-input"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="settings-field">
              <label className="settings-label">Email</label>
              <input
                className="settings-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </div>
          </section>

          {/* Playback Section */}
          <section className="settings-section">
            <h2 className="settings-section-title">Playback</h2>

            <div className="settings-row">
              <div className="settings-row-info">
                <span className="settings-row-label">Autoplay</span>
                <span className="settings-row-sub">Automatically play similar music when your queue ends</span>
              </div>
              <Toggle on={autoplay} onChange={setAutoplay} />
            </div>

            <div className="settings-row">
              <div className="settings-row-info">
                <span className="settings-row-label">Crossfade</span>
                <span className="settings-row-sub">Smooth transition between songs</span>
              </div>
              <Toggle on={crossfade} onChange={setCrossfade} />
            </div>

            <div className="settings-row">
              <div className="settings-row-info">
                <span className="settings-row-label">High Quality Audio</span>
                <span className="settings-row-sub">Stream at maximum quality (uses more data)</span>
              </div>
              <Toggle on={highQual} onChange={setHighQual} />
            </div>
          </section>

          {/* Notifications Section */}
          <section className="settings-section">
            <h2 className="settings-section-title">Notifications</h2>

            <div className="settings-row">
              <div className="settings-row-info">
                <span className="settings-row-label">New Releases</span>
                <span className="settings-row-sub">Get notified when artists you follow drop new music</span>
              </div>
              <Toggle on={notifs} onChange={setNotifs} />
            </div>
          </section>

          {/* Account Section */}
          <section className="settings-section">
            <h2 className="settings-section-title">Account</h2>

            <div className="settings-plan-card">
              <div className="settings-plan-info">
                <span className="settings-plan-name">Free Plan</span>
                <span className="settings-plan-desc">Unlimited streaming with ads · Standard audio quality</span>
              </div>
              <button type="button" className="settings-upgrade-btn">
                Upgrade to Pro
              </button>
            </div>

            <div className="settings-danger-zone">
              <button type="button" className="settings-danger-btn">Change Password</button>
              <button type="button" className="settings-danger-btn settings-danger-btn--red">Delete Account</button>
            </div>
          </section>

          <div className="settings-save-row">
            <button type="submit" className="settings-save-btn">
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default SettingsPage
