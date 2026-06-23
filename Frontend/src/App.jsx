import React, { useState, useEffect } from 'react'
import { ALL_TRACKS } from './data.js'
import { useLocalStorage } from './useLocalStorage.js'
import Sidebar from './Sidebar.jsx'
import Dashboard from './Dashboard.jsx'
import LibraryPage from './LibraryPage.jsx'
import ArtistsPage from './ArtistsPage.jsx'
import PlaylistsPage from './PlaylistsPage.jsx'
import SettingsPage from './SettingsPage.jsx'
import ProfileModal from './ProfileModal.jsx'
import BottomPlayer from './BottomPlayer.jsx'
import Toast from './Toast.jsx'

function App() {
  const [page,        setPage]        = useState('home')
  const [pageData,    setPageData]    = useState(null)
  const [activeTrack, setActiveTrack] = useState(null)
  const [showProfile, setShowProfile] = useState(false)
  const [toast,       setToast]       = useState(null)

  const [likedIds,       setLikedIds]       = useLocalStorage('sp_liked',  [])
  const [recentlyPlayed, setRecentlyPlayed] = useLocalStorage('sp_recent', [])

  function navigate(p, data = null) {
    setPage(p)
    setPageData(data)
  }

  function showToast(msg, type = 'info') {
    setToast({ msg, type, key: Date.now() })
  }

  function addToRecent(track) {
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(t => t.id !== track.id)
      return [track, ...filtered].slice(0, 15)
    })
  }

  function playTrack(track) {
    setActiveTrack(track)
    addToRecent(track)
  }

  function playAt(index) {
    const i = ((index % ALL_TRACKS.length) + ALL_TRACKS.length) % ALL_TRACKS.length
    playTrack(ALL_TRACKS[i])
  }

  function playNext() {
    const i = ALL_TRACKS.findIndex(t => t.id === activeTrack?.id)
    playAt(i + 1)
  }

  function playPrev() {
    const i = ALL_TRACKS.findIndex(t => t.id === activeTrack?.id)
    playAt(i - 1)
  }

  function toggleLike(trackId) {
    const isLiked = likedIds.includes(trackId)
    setLikedIds(prev => isLiked ? prev.filter(id => id !== trackId) : [...prev, trackId])
    showToast(isLiked ? 'Removed from Liked Songs' : 'Added to Liked Songs', isLiked ? 'unlike' : 'like')
  }

  // Global keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (e.code === 'Space') {
        e.preventDefault()
        window.dispatchEvent(new CustomEvent('sp:toggle-play'))
      }
      if (e.altKey && e.code === 'ArrowRight') { e.preventDefault(); playNext() }
      if (e.altKey && e.code === 'ArrowLeft')  { e.preventDefault(); playPrev() }
      if (e.code === 'KeyL' && !e.ctrlKey && !e.metaKey) {
        if (activeTrack) toggleLike(activeTrack.id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeTrack, likedIds])

  const sharedProps = {
    activeTrack,
    onPlay:         playTrack,
    navigate,
    onProfileClick: () => setShowProfile(true),
    likedIds,
    onToggleLike:   toggleLike,
    showToast,
    recentlyPlayed,
  }

  function renderPage() {
    switch (page) {
      case 'library':   return <LibraryPage   {...sharedProps} />
      case 'artists':   return <ArtistsPage   {...sharedProps} pageData={pageData} />
      case 'playlists': return <PlaylistsPage {...sharedProps} pageData={pageData} />
      case 'settings':  return <SettingsPage  {...sharedProps} />
      default:          return <Dashboard     {...sharedProps} />
    }
  }

  return (
    <div className="shell">
      <Sidebar activePage={page} navigate={navigate} />

      <div className="center-zone" key={page}>
        {renderPage()}
      </div>

      <BottomPlayer
        track={activeTrack}
        onNext={playNext}
        onPrev={playPrev}
        liked={activeTrack ? likedIds.includes(activeTrack.id) : false}
        onToggleLike={() => activeTrack && toggleLike(activeTrack.id)}
      />

      {showProfile && (
        <ProfileModal onClose={() => setShowProfile(false)} navigate={navigate} />
      )}

      {toast && <Toast key={toast.key} msg={toast.msg} type={toast.type} />}
    </div>
  )
}

export default App
