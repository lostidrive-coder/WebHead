WEBHEAD — Spider-Man Offline Reading Tracker
=============================================

Files
- index.html: app interface
- reading-order.js: starter issue data
- manifest.webmanifest + icons: iPhone home-screen metadata
- sw.js: offline app-shell cache

IMPORTANT iPHONE INSTALL
A service worker (needed for reliable offline PWA use) requires a secure HTTPS origin.
1. Put these files on a static HTTPS host you control (all files in the same folder).
2. Open the HTTPS address in Safari on your iPhone while online.
3. Tap Share -> Add to Home Screen.
4. Launch WEBHEAD from the Home Screen once while online. The app shell is then cached.
5. Open it once in Airplane Mode to verify offline launch.

Progress is stored in Safari IndexedDB on that iPhone. It does not sync automatically to other devices.
Use Backup & tools -> Export backup regularly. Restore from the JSON file on the same or another installation.

STARTER DATA
This build includes the 30 starter entries, not a verified complete chronology. It is a functional starter, not the complete 1,256-entry order. Import a JSON array to replace the reading-order list. Each item should contain:
{"title":"Amazing Spider-Man #1","year":"1963","note":"optional note","series":"Amazing Spider-Man"}

PERFORMANCE
The app renders only the filtered list and stores profile data in IndexedDB. The UI has no external runtime libraries or remote fonts. External links naturally need internet.

COPYRIGHT
No comic book pages or scans are bundled. The external resource points to Marvel’s official comics catalogue rather than an unauthorised scan source. This is an independent reading-progress tool and is not affiliated with Marvel or Comic Book Reading Orders.
