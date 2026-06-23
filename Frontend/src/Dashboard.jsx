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

function HeartBtn({ liked, onClick }) {
  return (
    <button
      className={`trow-heart${liked ? ' trow-heart--on' : ''}`}
      onClick={e => { e.stopPropagation(); onClick() }}
      title={liked ? 'Unlike' : 'Like'}
    >
      <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
  )
}

function FeaturedHero({ track, onPlay, liked, onToggleLike }) {
  if (!track) return null
  const cidx     = (track.id - 1) % TRACK_COLORS.length
  const [c1, c2] = TRACK_COLORS[cidx]
  const rating   = RATINGS[(track.id - 1) % RATINGS.length]

  return (
    <div
      className="hero-card"
      style={{ '--hc1': c1, '--hc2': c2 }}
    >
      <div className="hero-glow" />
      <div className="hero-inner">
        <div className="hero-thumb" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>
          <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.2)" width="36" height="36">
            <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
          </svg>
        </div>
        <div className="hero-info">
          <p className="hero-label">✦ Featured Track</p>
          <h2 className="hero-title">{track.title}</h2>
          <p className="hero-artist">by {track.artist}</p>
          <div className="hero-meta">
            <Stars n={rating} />
            <span className="hero-plays">{Number(track.stream_count).toLocaleString()} plays</span>
          </div>
        </div>
        <div className="hero-actions">
          <button
            className="hero-play-btn"
            style={{ background: `linear-gradient(135deg,${c1},${c2})` }}
            onClick={() => onPlay(track)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Play Now
          </button>
          <button
            className={`hero-like-btn${liked ? ' hero-like-btn--on' : ''}`}
            onClick={() => onToggleLike(track.id)}
          >
            <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function TrendingCard({ track, rank, onPlay, isActive }) {
  const cidx     = (track.id - 1) % TRACK_COLORS.length
  const [c1, c2] = TRACK_COLORS[cidx]
  return (
    <button
      className={`trending-card${isActive ? ' trending-card--active' : ''}`}
      onClick={() => onPlay(track)}
    >
      <span className="trending-rank">#{rank}</span>
      <div className="trending-thumb" style={{ background: `linear-gradient(135deg,${c1},${c2})` }} />
      <div className="trending-info">
        <span className="trending-title">{track.title}</span>
        <span className="trending-artist">{track.artist}</span>
        <span className="trending-plays">{(track.stream_count / 1000).toFixed(1)}k</span>
      </div>
    </button>
  )
}

function Dashboard({ activeTrack, onPlay, navigate, onProfileClick, likedIds, onToggleLike, recentlyPlayed }) {
  const [search, setSearch] = useState('')

  const query   = search.trim().toLowerCase()

  const topTrack  = [...ALL_TRACKS].sort((a, b) => b.stream_count - a.stream_count)[0]
  const trending  = [...ALL_TRACKS].sort((a, b) => b.stream_count - a.stream_count).slice(0, 5)

  const recentTracks = recentlyPlayed.length > 0
    ? recentlyPlayed.slice(0, 8)
    : ALL_TRACKS.slice(0, 8)

  const visible = query
    ? ALL_TRACKS.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.artist.toLowerCase().includes(query)
      )
    : recentTracks

  const artists = [...new Map(ALL_TRACKS.map(t => [t.artist, t])).values()]
    .map(t => ({ name: t.artist, count: ALL_TRACKS.filter(x => x.artist === t.artist).length }))

  const totalPlays = ALL_TRACKS.reduce((s, t) => s + t.stream_count, 0)

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="topbar-nav">
          <button className="topbar-arrow" title="Back">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
          <button className="topbar-arrow" title="Forward">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
          </button>
        </div>

        <div className="topbar-search">
          <svg className="ts-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            className="ts-input"
            placeholder="Search artists, songs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="ts-clear" onClick={() => setSearch('')}>✕</button>}
        </div>

        <div className="topbar-profile">
          <button className="profile-avatar" onClick={onProfileClick} title="Profile">AR</button>
        </div>
      </header>

      <div className="dash-body">
        <div className="dash-main">

          {/* Featured Hero */}
          {!query && (
            <FeaturedHero
              track={topTrack}
              onPlay={onPlay}
              liked={likedIds.includes(topTrack?.id)}
              onToggleLike={onToggleLike}
            />
          )}

          {/* Trending Now */}
          {!query && (
            <section className="section">
              <div className="section-head">
                <h2 className="section-title">Trending Now</h2>
                <button className="section-more" onClick={() => navigate('library')}>See all &rsaquo;</button>
              </div>
              <div className="trending-row">
                {trending.map((t, i) => (
                  <TrendingCard
                    key={t.id}
                    track={t}
                    rank={i + 1}
                    onPlay={onPlay}
                    isActive={activeTrack?.id === t.id}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Playlists */}
          {!query && (
            <section className="section">
              <div className="section-head">
                <h2 className="section-title">Playlists</h2>
                <button className="section-more" onClick={() => navigate('playlists')}>More &rsaquo;</button>
              </div>
              <div className="playlist-row">
                {PLAYLISTS_DEF.map(pl => {
                  const count = ALL_TRACKS.filter(t => t.playlists.includes(pl.id)).length
                  return (
                    <div
                      key={pl.id}
                      className="pl-card"
                      style={{ background: `linear-gradient(145deg,${pl.c1} 0%,${pl.c2} 100%)` }}
                      onClick={() => navigate('playlists', { selected: pl.id })}
                    >
                      <div className="pl-card-sheen" />
                      <div className="pl-card-art">
                        <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.25)" width="48" height="48">
                          <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
                        </svg>
                      </div>
                      <div className="pl-card-info">
                        <p className="pl-card-name">{pl.name}</p>
                        <p className="pl-card-count">{count} songs</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Recently Played / Search */}
          <section className="section">
            <div className="section-head">
              <h2 className="section-title">
                {query
                  ? `Results for "${search}"`
                  : recentlyPlayed.length > 0 ? 'Recently Played' : 'Top Tracks'}
              </h2>
              {!query && (
                <button className="section-more" onClick={() => navigate('library')}>View all &rsaquo;</button>
              )}
            </div>

            {visible.length === 0 ? (
              <p className="empty-state">No tracks match your search.</p>
            ) : (
              <div className="track-list">
                {visible.map((track) => {
                  const isActive = activeTrack?.id === track.id
                  const isLiked  = likedIds.includes(track.id)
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
                      <div
                        className="trow-thumb"
                        style={{ background: `linear-gradient(135deg,${c1},${c2})` }}
                      >
                        {isActive && <div className="trow-thumb-eq"><i/><i/><i/></div>}
                      </div>
                      <div className="trow-info">
                        <span className="trow-title">{track.title}</span>
                        <span className="trow-artist">{track.artist}</span>
                      </div>
                      <span className="trow-dur">{dur}</span>
                      <Stars n={rating} />
                      <HeartBtn liked={isLiked} onClick={() => onToggleLike(track.id)} />
                      <span className="trow-plays">{Number(track.stream_count).toLocaleString()}</span>
                      <button className="trow-more" onClick={e => e.stopPropagation()} title="More">···</button>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right Panel */}
        <aside className="dash-right">
          <section className="right-section">
            <h3 className="right-title">Fav Artists</h3>
            <div className="artist-list">
              {artists.slice(0, 6).map((a, i) => {
                const cidx = i % TRACK_COLORS.length
                const [c1, c2] = TRACK_COLORS[cidx]
                return (
                  <div
                    key={a.name}
                    className="artist-row"
                    onClick={() => navigate('artists', { selected: a.name })}
                  >
                    <div
                      className="artist-avatar"
                      style={{ background: `linear-gradient(135deg,${c1},${c2})` }}
                    >
                      {a.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="artist-info">
                      <span className="artist-name">{a.name}</span>
                      <span className="artist-sub">{a.count} songs</span>
                    </div>
                    <button className="artist-more" onClick={e => e.stopPropagation()}>›</button>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="right-section">
            <h3 className="right-title">Library Stats</h3>
            <div className="stats-grid">
              <div className="stat-tile" onClick={() => navigate('library')} style={{cursor:'pointer'}}>
                <span className="stat-val">{ALL_TRACKS.length}</span>
                <span className="stat-lbl">Tracks</span>
              </div>
              <div className="stat-tile" onClick={() => navigate('artists')} style={{cursor:'pointer'}}>
                <span className="stat-val">{artists.length}</span>
                <span className="stat-lbl">Artists</span>
              </div>
              <div className="stat-tile">
                <span className="stat-val">{Math.round(totalPlays / 1000)}k</span>
                <span className="stat-lbl">Plays</span>
              </div>
              <div className="stat-tile" onClick={() => navigate('playlists')} style={{cursor:'pointer'}}>
                <span className="stat-val">{PLAYLISTS_DEF.length}</span>
                <span className="stat-lbl">Playlists</span>
              </div>
            </div>
          </section>

          <section className="right-section">
            <h3 className="right-title">Keyboard Shortcuts</h3>
            <div className="shortcuts-list">
              {[
                ['Space', 'Play / Pause'],
                ['L', 'Like track'],
                ['Alt + →', 'Next track'],
                ['Alt + ←', 'Prev track'],
              ].map(([key, desc]) => (
                <div key={key} className="shortcut-row">
                  <kbd className="kbd">{key}</kbd>
                  <span className="shortcut-desc">{desc}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default Dashboard
