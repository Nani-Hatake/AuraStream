import React, { useState } from 'react'
import { ALL_TRACKS, PLAYLISTS_DEF, DURATIONS, RATINGS } from './data.js'
import TRACK_COLORS from './trackColors.js'

function Stars({ n }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= n ? 'star star--on' : 'star star--off'}>★</span>
      ))}
    </span>
  )
}

function PlaylistDetail({ playlist, onPlay, activeTrack, onBack }) {
  const tracks = ALL_TRACKS.filter(t => t.playlists.includes(playlist.id))

  return (
    <div className="page-body">
      <button className="back-btn" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        All Playlists
      </button>

      <div
        className="playlist-hero"
        style={{ background: `linear-gradient(135deg,${playlist.c1}88,${playlist.c2}44)` }}
      >
        <div
          className="playlist-hero-art"
          style={{ background: `linear-gradient(135deg,${playlist.c1},${playlist.c2})` }}
        >
          <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.35)" width="40" height="40">
            <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
          </svg>
        </div>
        <div className="playlist-hero-info">
          <p className="playlist-hero-label">Playlist</p>
          <h2 className="playlist-hero-name">{playlist.name}</h2>
          <p className="playlist-hero-desc">{playlist.description}</p>
          <p className="playlist-hero-count">{tracks.length} tracks</p>
        </div>
        <button
          className="playlist-hero-play"
          style={{ background: `linear-gradient(135deg,${playlist.c1},${playlist.c2})` }}
          onClick={() => tracks.length > 0 && onPlay(tracks[0])}
          title="Play all"
        >
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>

      <div className="track-list">
        {tracks.map((track, i) => {
          const isActive = activeTrack?.id === track.id
          const cidx     = (track.id - 1) % TRACK_COLORS.length
          const [c1, c2] = TRACK_COLORS[cidx]
          const dur      = DURATIONS[(track.id - 1) % DURATIONS.length]
          const rating   = RATINGS[(track.id - 1) % RATINGS.length]

          return (
            <div
              key={track.id}
              className={`trow${isActive ? ' trow--active' : ''}`}
              onClick={() => onPlay(track)}
            >
              <span className="trow-num">{isActive ? '▶' : i + 1}</span>
              <div className="trow-thumb" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>
                {isActive && <div className="trow-thumb-eq"><i/><i/><i/></div>}
              </div>
              <div className="trow-info">
                <span className="trow-title">{track.title}</span>
                <span className="trow-artist">{track.artist}</span>
              </div>
              <span className="trow-dur">{dur}</span>
              <Stars n={rating} />
              <span className="trow-plays">{Number(track.stream_count).toLocaleString()}</span>
              <button className="trow-more" onClick={e => e.stopPropagation()}>···</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PlaylistsPage({ activeTrack, onPlay, navigate, onProfileClick, pageData }) {
  const [selectedId, setSelectedId] = useState(pageData?.selected || null)

  const current = selectedId ? PLAYLISTS_DEF.find(p => p.id === selectedId) : null

  return (
    <div className="page-view">
      <header className="topbar">
        <div className="topbar-nav">
          <button className="topbar-arrow" onClick={() => navigate('home')} title="Home">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
        </div>
        <div className="page-heading">
          <h1 className="page-title">{current ? current.name : 'Playlists'}</h1>
          <span className="page-sub">
            {current
              ? `${ALL_TRACKS.filter(t => t.playlists.includes(current.id)).length} tracks`
              : `${PLAYLISTS_DEF.length} playlists`}
          </span>
        </div>
        <button className="profile-avatar" onClick={onProfileClick}>AR</button>
      </header>

      {current ? (
        <PlaylistDetail
          playlist={current}
          onPlay={onPlay}
          activeTrack={activeTrack}
          onBack={() => setSelectedId(null)}
        />
      ) : (
        <div className="page-body">
          <div className="playlists-grid">
            {PLAYLISTS_DEF.map(pl => {
              const count = ALL_TRACKS.filter(t => t.playlists.includes(pl.id)).length
              return (
                <button
                  key={pl.id}
                  className="pl-page-card"
                  style={{ background: `linear-gradient(145deg,${pl.c1} 0%,${pl.c2} 100%)` }}
                  onClick={() => setSelectedId(pl.id)}
                >
                  <div className="pl-card-sheen" />
                  <div className="pl-card-art">
                    <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.25)" width="52" height="52">
                      <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
                    </svg>
                  </div>
                  <div className="pl-card-info">
                    <p className="pl-card-name">{pl.name}</p>
                    <p className="pl-card-count">{count} songs</p>
                    <p className="pl-card-desc">{pl.description}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default PlaylistsPage
