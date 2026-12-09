# Geet Music Player

**Fast, browser-based music for every mood.**

Geet is a lightweight React web player built for instant playback — search a track, hit play, skip, loop, and keep going without friction. The UI is designed to feel like a modern music app while staying simple to run and deploy.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Highlights

| | |
|---|---|
| **Instant playback** | Cloud-hosted tracks stream quickly with a sticky player dock for play, pause, seek, next, and previous. |
| **App-style UI** | Dark ink theme, ember accents, glass panels, genre chips, and a responsive layout for desktop and mobile. |
| **Discover & filter** | Search by song, artist, or genre; filter with chips like Hip-Hop, Punjabi, Romantic, and more. |
| **Extras that help** | Shuffle, loop, session likes, up-next queue, and an embedded feedback form for product ideas. |

---

## Features

- **Play / pause** — one-click control from the dock or by selecting a track in Browse
- **Next / previous** — move through the full library without leaving the player
- **Seek & volume** — scrub progress and adjust volume (including mute)
- **Loop & shuffle** — repeat the current song or jump randomly on next
- **Search** — filter the catalog by song name, artist, or genre in real time
- **Genre chips** — quick filters for Hip-Hop, Punjabi, Romantic, Other, or All
- **Now playing** — large cover treatment (or generated cover art when images are missing)
- **Up next** — peek at the upcoming queue from the sidebar
- **Likes** — heart tracks during a session (UI state)
- **Feedback** — send ideas and bugs via the built-in forms.app embed
- **Responsive** — works across desktop, tablet, and phone layouts

---

## Tech stack

| Layer | Tools |
|---|---|
| UI | React 18, React Router, React Icons |
| Styling | Tailwind CSS, custom theme (ink / ember) |
| Audio | Native HTML5 `Audio` API |
| Tooling | Create React App (`react-scripts`) |
| Hosting | Cloudinary-backed song URLs (in `src/constants/data.js`) |

---

## Quick start

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node)

### Install & run

```bash
git clone https://github.com/Siddharth-Dagar-25/Geet-Music-Player.git
cd Geet-Music-Player
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) — the app hot-reloads as you edit.

### Production build

```bash
npm run build
```

Static files land in `build/` and can be served by any static host (Vercel, Netlify, GitHub Pages, etc.).

---

## Project structure

```text
Geet-Music-Player/
├── public/                 # HTML shell, icons, manifest
├── src/
│   ├── components/
│   │   ├── Home.js         # Landing page
│   │   ├── Track.js        # Main player (audio + UI)
│   │   ├── FeedbackForm.js # forms.app embed
│   │   ├── Body.js         # Router
│   │   └── TotalSongsScript.js
│   ├── constants/
│   │   └── data.js         # Song catalog (name, artist, genre, URLs)
│   ├── App.js
│   ├── index.js
│   └── index.css           # Tailwind + global theme
├── tailwind.config.js
└── package.json
```

---

## Development branch

Day-to-day work happens on `geet-dev`. Keep `main` stable for production deploys.

```bash
git checkout geet-dev
```

---

## Contributing

Contributions are welcome — code, docs, bug reports, or feature ideas.

1. Fork the repo  
2. Create a branch from `geet-dev` (preferred) or `main`  
3. Make your changes and commit with a clear message  
4. Open a pull request and describe what you changed  

**Ideas that help**

- Report bugs with steps to reproduce  
- Suggest genres, UX polish, or performance wins  
- Improve docs or accessibility  

---

## Maintainers & contributors

Built and maintained by [Siddharth Dagar](https://github.com/Siddharth-Dagar-25), with contributions from the open-source community.

---

## License

This project is open source. If a `LICENSE` file is present in the repo, that license applies; otherwise contributions are welcome under standard open-source collaboration practices.

---

<p align="center">
  <strong>Geet</strong> — music, instantly.
</p>
