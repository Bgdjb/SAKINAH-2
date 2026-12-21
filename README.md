# SAKINAH | سَكِينَة

**رفيقك إلى الطمأنينة** — تطبيق عربي أولًا للقرآن والأذكار والصلاة والمعرفة الإسلامية.

## Implemented in this version
- Responsive RTL React + TypeScript application, dark/light appearance.
- Quran surah index and reading from AlQuran Cloud API.
- Uthmani Arabic text and Alafasy verse recitation playback.
- Quran bookmarks and last-opened surah saved locally.
- A deliberately small adhkar collection with source references, filters, resettable local counters, and visible limits.
- Prayer times by city using AlAdhan API, calculation method 5 (Egyptian authority).
- Qibla bearing using browser geolocation only after explicit user action.
- Discover library grouped into Quran/tafsir, hadith, seerah/fiqh/books, and prayer-time references; links open original providers rather than copying unlicensed material.
- Local FAQ helper with clear limits; not a connected AI model or fatwa service.
- Noor Journey: five world outlines, a Three.js portal scene, a three-question sample quiz, and locally persisted sequential stage unlocking. The current sample quiz repeats between stages; the fifty stages are not fully authored mini-games.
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
- Full tafsir, hadith database, seerah lessons, downloadable books, and a comprehensive adhkar library are not bundled. The Discover section links to external sources; adding in-app texts requires verified content, licensing checks and review.
- The AI area is currently a local FAQ. A real AI integration requires a secure backend and server-side API secret.
- Noor Journey now saves completed sample stages locally and unlocks the next stage in sequence. It is still a prototype: the same short quiz repeats, and unique content/mini-games for all fifty stages are not complete.
- No user accounts or cloud synchronization are implemented. Bookmarks and counters remain on the current browser/device.

## Content sources and safety
See [CONTENT-SOURCES-AND-SAFETY.md](docs/CONTENT-SOURCES-AND-SAFETY.md) for data sources, privacy, licensing and assistant boundaries.
