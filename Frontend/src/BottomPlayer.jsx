import React, { useRef, useEffect, useState } from 'react'
import TRACK_COLORS from './trackColors.js'

const API = 'http://localhost/streampulse/Backend/index.php'

const WAVE_HEIGHTS = [
  8,14,22,30,18,34,26,12,38,24,30,16,10,28,36,22,14,32,20,12,
  28,18,24,34,14,26,10,22,30,16,20,36,12,24,18,32,8,28,22,16
]

function Waveform({ playing, c1, c2 }) {
  return (
    <div className="waveform">
      {WAVE_HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`wbar${playing ? ' wbar--live' : ''}`}
          style={{
            height: `${h}px`,
            background: playing
              ? `linear-gradient(to top, ${c1 || 'var(--purple)'}, ${c2 || 'var(--pink)'})`
              : undefined,
            animationDelay: playing ? `${(i * 0.04) % 0.96}s` : '0s',
          }}
        />
      ))}
    </div>
  )
}

function BottomPlayer({ track, onNext, onPrev, liked, onToggleLike }) {
  const audioRef   = useRef(null)
  const streamedId = useRef(null)

  const [playing,  setPlaying]  = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume,   setVolume]   = useState(() => {
    const saved = localStorage.getItem('sp_volume')
    return saved ? parseFloat(saved) : 0.8
  })

  // Listen for global space-bar toggle
  useEffect(() => {
    function onToggle() {
      const a = audioRef.current
      if (!a || !track) return
      if (playing) a.pause(); else a.play().catch(() => {})
      setPlaying(p => !p)
    }
    window.addEventListener('sp:toggle-play', onToggle)
    return () => window.removeEventListener('sp:toggle-play', onToggle)
  }, [playing, track])

  useEffect(() => {
    if (!track) return
    const audio  = audioRef.current
    audio.src    = track.audio_url
    audio.volume = volume
    audio.play().catch(() => {})
    setPlaying(true)
    setProgress(0)
    setDuration(0)

    if (streamedId.current !== track.id) {
      streamedId.current = track.id
      fetch(`${API}?route=tracks&id=${track.id}&action=stream`, { method: 'PATCH' }).catch(() => {})
    }
  }, [track])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      localStorage.setItem('sp_volume', String(volume))
    }
  }, [volume])

  function togglePlay() {
    const a = audioRef.current
    if (playing) a.pause(); else a.play().catch(() => {})
    setPlaying(p => !p)
  }

  function onTimeUpdate() {
    const a = audioRef.current
    setProgress(a.currentTime)
    if (a.duration && !isNaN(a.duration)) setDuration(a.duration)
  }

  function seek(e) {
    if (!duration) return
    audioRef.current.currentTime = (e.target.value / 1000) * duration
    setProgress(audioRef.current.currentTime)
  }

  function fmt(s) {
    if (!s || isNaN(s)) return '0:00'
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
  }

  const pct      = duration ? (progress / duration) * 100 : 0
  const slidVal  = duration ? (progress / duration) * 1000 : 0
  const cidx     = track ? (track.id - 1) % TRACK_COLORS.length : 0
  const [c1, c2] = TRACK_COLORS[cidx]

  const progressBg = `linear-gradient(to right,${c1 || 'var(--purple)'} 0%,${c1 || 'var(--purple)'} ${pct}%,rgba(255,255,255,0.09) ${pct}%,rgba(255,255,255,0.09) 100%)`
  const volumeBg   = `linear-gradient(to right,var(--purple) 0%,var(--purple) ${volume * 100}%,rgba(255,255,255,0.09) ${volume * 100}%,rgba(255,255,255,0.09) 100%)`

  return (
    <footer
      className="bplayer"
      style={{ '--glow-c1': c1, '--glow-c2': c2 }}
    >
      {/* Ambient glow under player */}
      {track && (
        <div
          className="bp-ambient"
          style={{ background: `radial-gradient(ellipse at 50% 100%, ${c2}28 0%, transparent 70%)` }}
        />
      )}

      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onEnded={onNext}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
      />

      {/* Left: Track Info */}
      <div className="bp-left">
        <div
          className="bp-thumb"
          style={{
            background: track
              ? `linear-gradient(135deg,${c1},${c2})`
              : 'var(--surface)'
          }}
        />
        <div className="bp-meta">
          <span className="bp-title">{track ? track.title : 'No track playing'}</span>
          <span className="bp-artist">{track ? track.artist : '—'}</span>
        </div>
        <button
          className={`bp-like${liked ? ' bp-like--on' : ''}`}
          onClick={onToggleLike}
          title={liked ? 'Unlike (L)' : 'Like (L)'}
          disabled={!track}
        >
          <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Center: Controls + Progress */}
      <div className="bp-center">
        <div className="bp-controls">
          <button className="bp-skip" onClick={onPrev} disabled={!track} title="Previous (Alt+←)">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
          </button>

          <button className="bp-play" onClick={togglePlay} disabled={!track} title="Play/Pause (Space)">
            {playing
              ? <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              : <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            }
          </button>

          <button className="bp-skip" onClick={onNext} disabled={!track} title="Next (Alt+→)">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zm2.5-6 6-4.35v8.7L8.5 12zM16 6h2v12h-2z"/></svg>
          </button>
        </div>

        <div className="bp-progress-wrap">
          <span className="bp-time">{fmt(progress)}</span>
          <div className="bp-progress-track">
            <input
              className="bp-progress"
              type="range"
              min="0" max="1000" step="1"
              value={slidVal}
              onChange={seek}
              disabled={!track}
              style={{ background: progressBg }}
            />
          </div>
          <span className="bp-time">{fmt(duration)}</span>
        </div>
      </div>

      {/* Right: Waveform + Volume */}
      <div className="bp-right">
        <Waveform playing={playing && !!track} c1={c1} c2={c2} />

        <div className="bp-vol-row">
          <svg className="bp-vol-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
          </svg>
          <input
            className="bp-vol"
            type="range"
            min="0" max="100"
            value={Math.round(volume * 100)}
            onChange={e => setVolume(e.target.value / 100)}
            style={{ background: volumeBg }}
          />
        </div>
      </div>
    </footer>
  )
}

export default BottomPlayer
