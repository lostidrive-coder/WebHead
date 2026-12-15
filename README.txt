WEBHEAD — Spider-Man Offline Reading & Collection Tracker (Version 1.0)
======================================================================

VERSION 1.0 — OFFLINE-FIRST COLLECTION EDITION
- Builds on v0.9 while keeping the existing IndexedDB database and profile data.
- Offline readiness banner distinguishes local functions from external services.
- Requests persistent browser storage where supported (browser may decline).
- Exports a portable offline data pack containing profiles, chronology and provider preference.
- Per-profile procurement list for missing/wanted issues, target price, notes and secure seller/catalogue URL.
- Procurement list can be exported as CSV for use in a spreadsheet.
- Issue cards include a quick “Want” action to add an issue to the procurement list.
- Existing profiles, progress, favourites, notes, reader links, sessions, collection states and offline PDFs are retained.
- Service worker cache updated to v10; same-origin app assets are cached for offline use.

OFFLINE-FIRST MODEL
WEBHEAD's core catalogue, profiles, notes, favourites, collection states, reading history and procurement list are stored locally in this browser. After the first successful online load, the app shell and its bundled data are cached for offline use. External catalogues, partner readers and seller links require an internet connection. Provider outages do not delete or invalidate local tracking data.

PROCUREMENT LIST
Use the “＋ Want” action on an issue. Enter an optional target price, secure https:// seller/catalogue URL and notes. The record is profile-specific and remains available offline. The URL is a personal reference only; WEBHEAD does not verify stock, price or seller legitimacy. Export the list as CSV from Backup & tools.

OFFLINE DATA PACK
Use Backup & tools → Export offline data pack. This exports a JSON file containing all profiles, reading progress, collection and procurement data, chronology and provider preference. It does NOT contain offline PDF files; export PDFs individually from the Offline PDF library. Keep copies of both the data pack and PDFs outside Safari.

PERSISTENT STORAGE
WEBHEAD requests persistent browser storage where supported. The browser may refuse. Even when granted, keep regular backups; iOS storage behaviour and quotas vary. Clearing Safari website data can remove the local database and saved PDFs.

OFFLINE PDF LIBRARY
- PDFs remain in this Safari installation's IndexedDB storage.
- PDFs are not embedded in JSON backups or offline data packs. Export each PDF separately before moving devices or clearing website data.
- Keep original copies elsewhere. Browser storage can be evicted and quota varies.
- Each PDF has a 150 MB app-level size limit; actual browser limits may be lower.
- Only store content you own or are authorised to store.

CHRONOLOGY STATUS
The built-in chronology remains a 133-entry classic-era starter library. It is not a comprehensive Spider-Man chronology. Import a separately researched JSON chronology using Library Tools. Stable UIDs preserve matching progress when updating the chronology.

PROVIDERS
Provider selection is separate from the local library. It opens configured catalogue or authorised reading destinations; it does not guarantee issue availability. No unauthorised comic-download integration is included. Personal server and partner APIs remain future work.

INSTALL / UPDATE ON IPHONE
1. Export your current profile backup and export PDFs separately.
2. Extract this ZIP.
3. Replace the files in the root of your existing HTTPS hosting repository.
4. Keep the same site URL and repository.
5. Open the site in Safari while online, reload, and relaunch the Home Screen app.
6. Check profiles, reading progress, collection, procurement list and offline PDFs.
7. Test Airplane Mode after one successful online load.

TESTING STATUS
JavaScript syntax and archive integrity have been checked. This build has not been physically tested on an iPhone. Browser storage persistence, PDF behaviour and service-worker updates can vary by iOS release.

WEBHEAD is an independent fan-made tracker and is not affiliated with Marvel.
