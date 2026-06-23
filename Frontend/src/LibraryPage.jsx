import React, { useState } from 'react'
import { ALL_TRACKS, DURATIONS, RATINGS } from './data.js'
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

function LibraryPage({ activeTrack, onPlay, navigate, onProfileClick, likedIds, onToggleLike }) {
  const [sort,   setSort]   = useState('plays')
  const [search, setSearch] = useState('')
  const [order,  setOrder]  = useState('desc')
  const [filter, setFilter] = useState('all')

  const query = search.trim().toLowerCase()

  let filtered = ALL_TRACKS
  if (filter === 'liked') filtered = ALL_TRACKS.filter(t => likedIds.includes(t.id))

  const sorted = [...filtered]
    .filter(t => !query || t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query))
    .sort((a, b) => {
      let va, vb
      if (sort === 'plays')  { va = a.stream_count; vb = b.stream_count }
      if (sort === 'title')  { va = a.title.toLowerCase(); vb = b.title.toLowerCase() }
      if (sort === 'artist') { va = a.artist.toLowerCase(); vb = b.artist.toLowerCase() }
      if (sort === 'title' || sort === 'artist') {
        return order === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va)
      }
      return order === 'asc' ? va - vb : vb - va
    })

  function toggleSort(key) {
    if (sort === key) setOrder(o => o === 'asc' ? 'desc' : 'asc')
    else { setSort(key); setOrder('desc') }
  }

  const sortArrow = (key) => sort === key ? (order === 'desc' ? ' ↓' : ' ↑') : ''

  return (
    <div className="page-view">
      <header className="topbar">
        <div className="topbar-nav">
          <button className="topbar-arrow" onClick={() => navigate('home')} title="Home">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
        </div>
        <div className="page-heading">
          <h1 className="page-title">Library</h1>
          <span className="page-sub">{sorted.length} tracks</span>
        </div>
        <div className="topbar-search">
          <svg className="ts-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            className="ts-input"
            placeholder="Filter tracks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="ts-clear" onClick={() => setSearch('')}>✕</button>}
        </div>
        <button className="profile-avatar" onClick={onProfileClick}>AR</button>
      </header>

      <div className="page-body">
        <div className="lib-toolbar">
          <div className="lib-filters">
            {['all', 'liked'].map(f => (
              <button
                key={f}
                className={`lib-filter-btn${filter === f ? ' lib-filter-btn--active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'liked' ? '♥ Liked' : 'All Tracks'}
              </button>
            ))}
          </div>
          <div className="lib-sort-bar">
            <span className="lib-sort-label">Sort:</span>
            {['plays', 'title', 'artist'].map(key => (
              <button
                key={key}
                className={`lib-sort-btn${sort === key ? ' lib-sort-btn--active' : ''}`}
                onClick={() => toggleSort(key)}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}{sortArrow(key)}
              </button>
            ))}
          </div>
        </div>

        {sorted.length === 0 ? (
          <p className="empty-state">
            {filter === 'liked' ? 'No liked songs yet. Press L on any track to like it.' : 'No tracks match your search.'}
          </p>
        ) : (
          <div className="track-list">
            {sorted.map((track, i) => {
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
                  <HeartBtn liked={isLiked} onClick={() => onToggleLike(track.id)} />
                  <span className="trow-plays">{Number(track.stream_count).toLocaleString()}</span>
                  <button className="trow-more" onClick={e => e.stopPropagation()}>···</button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default LibraryPage
