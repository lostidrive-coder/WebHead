WEBHEAD — Spider-Man Offline Reading Tracker (Version 0.3)
==========================================================

WHAT'S NEW IN 0.3
- Provider selector: choose the official Marvel catalogue, Marvel Comics app, or Offline only.
- Each issue has a quick link to the selected provider.
- Provider selection is independent of profiles, reading progress, favourites and notes.
- Provider registry is separated into providers.js so additional lawful catalogue/reading providers can be added in future releases.
- Updated service-worker cache version to ensure the new provider file is installed.

FILES
- index.html: app interface and local data handling
- reading-order.js / reading-order.json: starter issue data
- providers.js: supported provider registry
- manifest.webmanifest + icons: iPhone home-screen metadata
- sw.js: offline app-shell cache

IPHONE INSTALL / UPDATE
1. Host all files in this folder together on a static HTTPS host.
2. Open the site in Safari while online.
3. For a new install: Share -> Add to Home Screen. For an update: open the hosted site in Safari and reload, then relaunch the Home Screen app.
4. Launch WEBHEAD online once after each update so the new app shell is cached.
5. Test in Airplane Mode.

DATA AND PRIVACY
- Profiles, reading progress, favourites and notes are stored locally in Safari IndexedDB on this iPhone.
- Provider selection is stored locally in browser storage.
- No account, analytics service or remote sync is included.
- Export a JSON backup regularly. Restoring a backup replaces the current profiles.
- Clearing Safari website data may remove local progress. Keep backups somewhere safe.

STARTER DATA
This build includes 30 starter entries, not a verified complete chronology. Import a JSON array of issues to replace the reading-order list. Each item should contain:
{"title":"Amazing Spider-Man #1","year":"1963","note":"optional note","series":"Amazing Spider-Man"}
Keep issue titles stable between data updates to preserve matching progress. A future release should move to permanent issue IDs for stronger compatibility.

PROVIDERS
The provider selector currently supports official Marvel information/reading destinations and Offline only. The connection check only reports device network status; it cannot guarantee a provider is online or that a specific issue is available. Provider definitions live in providers.js. Add future providers only when their catalogue/reading links are authorised and stable.

COPYRIGHT / STATUS
No comic pages or scans are bundled. WEBHEAD is an independent fan-made progress tracker, not affiliated with Marvel or any reading-order website. The 30-item starter list is not a complete or verified chronology.
