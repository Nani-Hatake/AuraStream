# StreamPulse — Open-Audio Streaming Platform
https://www.linkedin.com/posts/manepalli-bharath-247b3b233_frontenddevelopment-webdevelopment-javascript-ugcPost-7475202442733703168-f01k/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADpd8pcBASK4SbxM8FnM7UvXnxdQEQJG1RU
A full-stack music streaming web application built with **React 18**, **PHP (OOP/PDO)**, and **MySQL** — designed to Dribbble/Behance quality standards with a rich feature set.

---

## Live Features

### Playback & Controls
- Real audio playback via HTML5 `<audio>` with seek bar and progress tracking
- Waveform visualizer (40 bars, gradient-animated) that reacts to the current track's color palette
- Ambient glow on the player bar — color-matches the active track dynamically
- **Keyboard shortcuts**: `Space` play/pause · `L` like/unlike · `Alt+→/←` next/prev track
- Volume persists across sessions via `localStorage`

### Navigation (5 full pages)
| Page | What it does |
|---|---|
| **Home** | Featured track hero, trending top-5 row, playlists, recently played |
| **Library** | All 20 tracks — sortable by plays / title / artist, filterable to Liked Songs |
| **Artists** | Artist card grid → click for artist detail with bio and full track list |
| **Playlists** | Playlist cards → click for detail with filtered tracks and Play All |
| **Settings** | Profile editing, playback toggles, plan/account management |

### Data Persistence (localStorage)
- **Liked Songs** — heart any track, survives page refresh and session restart
- **Recently Played** — home page shows real listening history (up to 15 tracks)
- **Volume level** — remembered between sessions

### UI/UX
- Dark-mode design system with CSS custom properties (tokens)
- Glassmorphic track rows with hover translate + active purple border
- Smooth page transition (fade + slide-up) on every navigation
- Toast notifications on like/unlike with fade-in animation
- Profile modal with stats (tracks, liked, plays, playlists)
- Fully responsive — collapses to single-column mobile layout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 4 |
| Routing | State-based (no React Router — `useState` switch) |
| Styling | Plain CSS with custom properties, CSS Grid, Flexbox |
| Backend | PHP 8 — OOP, PDO with parameterized queries |
| Database | MySQL — relational schema with FK constraints |
| Audio | HTML5 Audio API + SoundHelix public MP3 streams |
| Persistence | `localStorage` for liked songs, history, volume |

---

## Project Structure

```
ProjectMusic/
├── Backend/
│   ├── Database.php          # Singleton PDO connection
│   ├── TrackController.php   # getAllTracks, incrementStreamCount
│   └── index.php             # REST router (CORS, GET/PATCH)
├── Frontend/
│   ├── src/
│   │   ├── App.jsx            # Root — routing, global state, keyboard shortcuts
│   │   ├── Sidebar.jsx        # Icon nav (5 routes)
│   │   ├── Dashboard.jsx      # Home — hero, trending, playlists, recently played
│   │   ├── LibraryPage.jsx    # Sortable track list with liked filter
│   │   ├── ArtistsPage.jsx    # Artist grid + artist detail
│   │   ├── PlaylistsPage.jsx  # Playlist grid + playlist detail
│   │   ├── SettingsPage.jsx   # Settings form with toggle switches
│   │   ├── ProfileModal.jsx   # Profile overlay with stats
│   │   ├── BottomPlayer.jsx   # Audio engine + waveform + ambient glow
│   │   ├── Toast.jsx          # Animated toast notification
│   │   ├── useLocalStorage.js # Custom hook for persistent state
│   │   ├── data.js            # 20 tracks, 3 playlists, user seed data
│   │   ├── trackColors.js     # Gradient palette per track
│   │   └── index.css          # Full design system (~1000 lines)
│   └── vite.config.js
└── schema.sql                 # DB schema + seed data
```

---

## Running Locally

### Frontend only (no backend required — uses demo data)

```bash
cd Frontend
npm install
npm run dev
# opens http://localhost:3000
```

### Full stack (with PHP + MySQL)

1. Import `schema.sql` into MySQL as database `streampulse`
2. Configure `Backend/Database.php` with your credentials
3. Serve `Backend/` from a PHP-capable server (XAMPP/Laragon) at `localhost/streampulse/Backend/`
4. Run `npm run dev` in `Frontend/`

---

## Database Schema

```sql
users         — id, username, email, password_hash, created_at
tracks        — id, title, artist_id (FK), audio_url, stream_count
playlists     — id, name, user_id (FK), created_at
playlist_tracks — playlist_id (FK), track_id (FK)   [many-to-many]
```

---

## Design Decisions

- **No React Router** — all navigation is pure `useState`. Pages are components; `navigate(page, data)` is passed as a prop. This keeps the bundle lean and demonstrates manual state management.
- **localStorage over Context** — `useLocalStorage` custom hook provides persistence without a global store. Simple, transparent, zero dependencies.
- **Demo-first approach** — the frontend works fully without a backend, using `data.js` as a local source of truth. The PHP backend adds stream-count tracking via PATCH requests; all other reads use client-side data.
- **CSS custom properties** — the entire color palette and spacing scale lives in `:root` tokens. Theming, dark mode, or brand changes are a single-file edit.

---

## Author

Built by [Manepalli Bharath bharath3890@gmail.com]
