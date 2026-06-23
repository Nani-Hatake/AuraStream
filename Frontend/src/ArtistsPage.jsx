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

const ARTIST_BIOS = {
  nova_beats:       'Electronic producer blending ambient textures with pulsing beats.',
  the_lowkeys:      'Indie duo crafting melancholic soundscapes for late-night listening.',
  drift_audio:      'Ambient artist exploring the space between silence and sound.',
  luna_wave:        'Synth-pop visionary with a passion for vintage equipment and modern production.',
  retro_wave:       'Champion of the 80s sound — big hair, bigger riffs.',
  classic_cuts:     'Curated collection of essential tracks from the golden age of rock.',
  pop_archive:      'Definitive catalog of chart-topping pop from the 1980s.',
  lo_fi_collective: 'Community of beatmakers serving warm, hazy lo-fi for study and relaxation.',
  mellow_house:     'Deep house producer with a soulful twist and easy-going vibe.',
}

function getArtists() {
  const map = new Map()
  ALL_TRACKS.forEach(t => {
    if (!map.has(t.artist)) map.set(t.artist, [])
    map.get(t.artist).push(t)
  })
  return Array.from(map.entries()).map(([name, tracks]) => ({ name, tracks }))
}

function ArtistDetail({ artist, tracks, onPlay, activeTrack, onBack }) {
  const cidx     = ALL_TRACKS.findIndex(t => t.artist === artist) % TRACK_COLORS.length
  const [c1, c2] = TRACK_COLORS[cidx < 0 ? 0 : cidx]

  return (
    <div className="page-body">
      <button className="back-btn" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        All Artists
      </button>

      <div className="artist-hero" style={{ background: `linear-gradient(135deg,${c1}44,${c2}22)` }}>
        <div className="artist-hero-avatar" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>
          {artist.charAt(0).toUpperCase()}
        </div>
        <div className="artist-hero-info">
          <h2 className="artist-hero-name">{artist}</h2>
          <p className="artist-hero-bio">{ARTIST_BIOS[artist] || 'Independent music creator.'}</p>
          <p className="artist-hero-count">{tracks.length} tracks</p>
        </div>
      </div>

      <h3 className="section-title" style={{ marginBottom: 14 }}>All Tracks</h3>
      <div className="track-list">
        {tracks.map((track, i) => {
          const isActive = activeTrack?.id === track.id
          const tc       = (track.id - 1) % TRACK_COLORS.length
          const [tc1, tc2] = TRACK_COLORS[tc]
          const dur      = DURATIONS[(track.id - 1) % DURATIONS.length]
          const rating   = RATINGS[(track.id - 1) % RATINGS.length]

          return (
            <div
              key={track.id}
              className={`trow${isActive ? ' trow--active' : ''}`}
              onClick={() => onPlay(track)}
            >
              <span className="trow-num">{isActive ? '▶' : i + 1}</span>
              <div className="trow-thumb" style={{ background: `linear-gradient(135deg,${tc1},${tc2})` }}>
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

function ArtistsPage({ activeTrack, onPlay, navigate, onProfileClick, pageData }) {
  const artists = getArtists()
  const [selectedArtist, setSelectedArtist] = useState(pageData?.selected || null)

  const current = selectedArtist ? artists.find(a => a.name === selectedArtist) : null

  return (
    <div className="page-view">
      <header className="topbar">
        <div className="topbar-nav">
          <button className="topbar-arrow" onClick={() => navigate('home')} title="Home">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
        </div>
        <div className="page-heading">
          <h1 className="page-title">{current ? current.name : 'Artists'}</h1>
          <span className="page-sub">
            {current ? `${current.tracks.length} tracks` : `${artists.length} artists`}
          </span>
        </div>
        <button className="profile-avatar" onClick={onProfileClick}>AR</button>
      </header>

      {current ? (
        <ArtistDetail
          artist={current.name}
          tracks={current.tracks}
          onPlay={onPlay}
          activeTrack={activeTrack}
          onBack={() => setSelectedArtist(null)}
        />
      ) : (
        <div className="page-body">
          <div className="artist-grid">
            {artists.map((a, i) => {
              const cidx     = i % TRACK_COLORS.length
              const [c1, c2] = TRACK_COLORS[cidx]
              return (
                <button
                  key={a.name}
                  className="artist-card"
                  onClick={() => setSelectedArtist(a.name)}
                >
                  <div
                    className="artist-card-avatar"
                    style={{ background: `linear-gradient(135deg,${c1},${c2})` }}
                  >
                    {a.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="artist-card-name">{a.name}</span>
                  <span className="artist-card-count">{a.tracks.length} songs</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default ArtistsPage
