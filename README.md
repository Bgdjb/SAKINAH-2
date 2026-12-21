# SAKINAH | سَكِينَة

**رفيقك إلى الطمأنينة** — تطبيق عربي أولًا للقرآن والأذكار والصلاة والمعرفة الإسلامية.

## Implemented in this version
- Responsive RTL React + TypeScript application, dark/light appearance.
- Quran surah index and reading from AlQuran Cloud API.
- Uthmani Arabic text and Alafasy verse recitation playback.
- Quran bookmarks and last-opened surah saved locally.
- A small adhkar collection with source references and local counters.
- Prayer times by city using AlAdhan API, calculation method 5 (Egyptian authority).
- Qibla bearing using browser geolocation only after explicit user action.
- Discover page linking to source and reference providers.
- Local FAQ helper with clear limits; not a connected AI model or fatwa service.
- Noor Journey: five world outlines, fifty planned stages, a Three.js portal scene, and a small sample quiz.
- PWA manifest, SVG icon, service worker shell cache, and caching for previously opened Quran API responses.

## Run locally
```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages
The repository workflow builds the Vite app and deploys the dist directory through GitHub Actions. GitHub Pages must be enabled for this repository with the source set to **GitHub Actions** in Settings → Pages. The deployment URL is expected to be:
https://bgdjb.github.io/SAKINAH-2/

## Important limitations
- Prayer times are estimates from AlAdhan and may differ from the local official authority or mosque.
- Quran text, audio and prayer data require an internet connection on first use; only previously fetched Quran API responses are cached.
- This is not a complete offline Quran/audio package.
- Tafsir, full hadith library, seerah, books and comprehensive daily adhkar still need verified content, licensing checks and review.
- The AI area is currently a local FAQ. A real AI integration requires a secure backend and server-side API secret.
- Noor Journey has a Three.js visual prototype and sample quiz. Its fifty stages and mini-games are not fully authored or playable yet.
- No user accounts or cloud synchronization are implemented. Bookmarks and counters remain on the current browser/device.

## Content sources and safety
See [CONTENT-SOURCES-AND-SAFETY.md](docs/CONTENT-SOURCES-AND-SAFETY.md) for data sources, privacy, licensing and assistant boundaries.
