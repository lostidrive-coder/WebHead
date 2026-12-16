WEBHEAD — UNIVERSAL MEDIA READING PLATFORM
===========================================

VERSION 1.1 — UNIVERSAL PLATFORM FOUNDATION

WHAT WEBHEAD IS BECOMING
WEBHEAD is intended to be a platform for enjoying and tracking sequential media: comics, manga, manhwa, webcomics, graphic novels and other formats. Spider-Man is the initial sample catalogue only. The platform should not be tied to Marvel, DC, a single publisher, one language, one numbering scheme or one reading direction.

The architecture separates:
1. Platform: profiles, settings, backups, reader, offline storage and providers.
2. Catalogue: works, series, volumes, issues, chapters, editions, creators and metadata.
3. Reading paths: publication order, chronology, publisher guides, crossover guides, custom paths and community-submitted guides.
4. Reading state: each profile's own progress, favourites, notes, collection and history.

VERSION 1.1 FEATURES
- Rebrands the app as a universal media platform.
- Adds per-profile imported reading guides. Each guide references existing catalogue entries by stable UID and can carry section labels, notes and optional choice-group labels.
- Lets the active profile select a guide, export it or return to the default catalogue order.
- Adds a provider extension foundation based on JSON manifests. Custom provider definitions are data-only HTTPS destinations/search templates.
- Provider-supplied JavaScript is never executed. Android APK extensions are not compatible with this iPhone PWA and are not loaded.
- Adds export and removal for custom provider definitions.
- Preserves the existing IndexedDB database, profiles, reading state, PDFs and backups.

READING GUIDE FORMAT
A guide is a JSON object. Every UID must already exist in the local catalogue. Example:

{
  "format": "WEBHEAD-READING-GUIDE",
  "version": 1,
  "title": "Example reading path",
  "description": "A user-created order",
  "source": "User supplied",
  "entries": [
    {"uid": "existing-catalogue-uid-1", "section": "Part 1", "note": ""},
    {"uid": "existing-catalogue-uid-2", "section": "Part 1", "note": "Optional context"}
  ]
}

A guide cannot silently invent or import missing catalogue records. Import the catalogue entries first, then import the guide. Guides are stored within the active profile; reading progress remains keyed to stable catalogue UIDs.

PROVIDER MANIFEST FORMAT
A provider is a trusted destination definition, not an executable extension. Example:

{
  "id": "example-catalogue",
  "name": "Example official catalogue",
  "kind": "metadata",
  "description": "Official catalogue search",
  "url": "https://example.org/catalogue",
  "search": "https://example.org/search?q={query}"
}

Allowed kinds: metadata, reading, personal-server, catalogue.
Only HTTPS URLs are accepted. Search templates may use {query}. Never include passwords or API keys in manifests. Do not import manifests from unknown sources. This version does not run remote code, scrape websites, access credentials, or download comic files.

METADATA DIRECTION
- COMET: comics-industry product metadata standard.
- ComicInfo.xml: metadata embedded in locally held comic archives.
- OPDS: catalogue and acquisition interoperability.
These are reference points, not claims that all formats are already implemented.

KNOWN LIMITS
- The included Spider-Man chronology remains a 133-entry starter dataset, not a complete chronology.
- Guide import/export is implemented; branching guide navigation, community sharing, ratings, moderation and versioned guide updates are future work.
- The catalogue is still based on the original issue-list model. A full universal work/series/volume/issue/chapter database requires a later migration.
- Providers are link/search manifests only; no arbitrary code execution or automated content retrieval.
- No page-level progress detection for external readers.
- Offline PDFs are still separate from JSON profile backups.
- iOS may evict local browser data. Keep backups and export PDFs individually.

UPDATING ON IPHONE
1. Export your existing WEBHEAD backup and separately export saved PDFs.
2. Extract this ZIP.
3. Replace the files in the root of your existing HTTPS hosting repository.
4. Keep the same site URL and repository.
5. Open the site in Safari while online, reload, then relaunch the Home Screen app.
6. Check profiles, progress, PDFs and provider settings.
7. Test offline mode after a successful online load.

TESTING STATUS
The archive and JavaScript syntax should be checked before deployment. This build has not been physically tested on an iPhone. Keep the v1.0 ZIP and a fresh profile backup so you can roll back if needed.
