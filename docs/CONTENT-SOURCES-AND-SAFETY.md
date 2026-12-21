# SAKINAH content, sources and safety notes

## Live integrations in this repository

- Quran text and surah index: AlQuran Cloud API, https://api.alquran.cloud/v1.
- Recitation stream: AlQuran Cloud audio edition ar.alafasy.
- Prayer timings and Qibla bearing: AlAdhan API, https://api.aladhan.com/v1.
- The prayer calculator uses method 5 (Egyptian General Authority of Survey) by default. Local mosque or official calendar may differ; users should follow the authority they normally rely on.
- Quran API data is fetched at runtime. The service worker caches successful Quran API responses after they are opened; this does not mean the complete Quran is pre-downloaded.

## Adhkar content

The initial small set of adhkar displays a source reference beside each item. It is intentionally not presented as a comprehensive daily adhkar book. Verify the wording, context, count, and hadith grading against the cited source before expanding it.

## Translation and publication

QuranEnc republication terms require, among other things, preserving the text without modification, attributing QuranEnc, displaying the version, keeping translations current, and avoiding inappropriate advertising. Read the current terms before importing any translation:
- https://quranenc.com/en/home/about
- https://quranenc.com/en/home/api/terms

Do not scrape or redistribute tafsir, books, recitations, images, or translations unless their terms permit the intended use. Keep source names and version information visible.

## AI assistant boundary

The current in-app helper is a local FAQ, not a connected generative AI model. A production AI assistant needs a server-side function or backend that stores its provider key as a secret, applies rate limits, logs safely, and returns citations. Never put an API key in Vite client variables or browser JavaScript. The assistant must not invent Quran verses, hadith, source citations, or fatwas. It should not issue independent religious rulings and should refer personal questions to qualified scholars or trusted official institutions.

## Location and privacy

- Prayer timings use the city and country entered by the user.
- Qibla uses browser geolocation only after the user presses the location button and grants permission.
- Do not store precise coordinates. The app sends the coordinates to AlAdhan only to retrieve the Qibla bearing.
- Bookmarks and adhkar counters are stored in local browser storage on the current device.

## Offline behavior

The app shell and previously opened Quran API responses may be cached by the service worker. Prayer times, first-time Quran downloads, audio streaming, and external reference sites still require internet access. This is not a full offline Quran/audio download feature.

## 3D performance

The Noor Journey portal is rendered with Three.js and loaded lazily only when the game view is opened. The current 3D scene is a visual prototype; its quiz, levels, progression, and remaining worlds still need complete authored educational content and testing.

## Discover library

The Discover screen groups external links for Quran/tafsir, hadith, seerah/fiqh/books, and prayer data. These are source links, not copied or bundled books. A link being listed does not certify every page or every opinion on that provider; verify the specific material, edition, attribution, and license before using it in-app. The app currently does not contain a complete in-app tafsir, hadith, seerah, or book collection.
