WEBHEAD Universal Platform v1.4
================================

MAIN CHANGE: portable provider packs
------------------------------------
Import a generic JSON file containing one or more provider definitions. Export the
provider pack independently of your WEBHEAD catalogue, profiles, guides and progress.
Replace or disable a provider without changing any core reading data.

Supported provider kinds:
- web-search: HTTPS website plus a {query} search URL template.
- web-link: HTTPS website link only.
- opds: OPDS catalogue endpoint declaration (OPDS 1.x/2.0 metadata).

Replacement groups let you keep several alternatives together. This release uses
manual selection: if one source changes or stops working, disable it and select another.
The app never changes a catalogue item's ID or reading progress when providers change.

GENERIC JSON IMPORT
-------------------
Use provider-template.json as the starting point. You can:
- import a provider pack with multiple providers;
- import a single provider object;
- import an array of provider objects;
- export your current provider pack and edit it elsewhere.

The importer validates required fields, IDs, URL schemes, supported kinds and search
templates. It rejects javascript:, data:, file: and non-HTTPS remote URLs. It never
executes code contained in a JSON file.

IMPORTANT LIMITATION
--------------------
There is no universal adapter that can make every arbitrary website searchable or
readable. Website layouts, APIs, authentication and permissions differ. Generic web
providers can open a site and construct its documented search URL. OPDS providers
declare standard catalogue feeds, but live feed retrieval/reading is not implemented
in this release. A website-specific connector must use a documented, permitted API or
a supported standard and remain separate from WEBHEAD core.

OPDS 2.0 is a standard JSON catalogue format. A provider can declare an OPDS endpoint;
actual feed parsing, pagination and reader integration are future work.

PRESERVED CORE
--------------
Profiles, catalogue records, guides, per-profile progress, reading sessions, manual
position, notes, history and backups are stored separately from provider definitions.
Importing providers updates only the provider registry. Full backups remain available.

SAFETY / PRIVACY
----------------
- No remote JavaScript or executable provider extensions.
- No scraping or access-control bypass.
- No passwords, cookies or access tokens stored in provider JSON.
- Only use providers for authorised catalogues, licensed services, public-domain works,
  or personal/self-hosted libraries you control.
- Provider JSON is data, not trusted code.

UPDATE
------
1. Export a full v1.3 backup and provider pack.
2. Keep the v1.3 ZIP as rollback.
3. Replace hosted app files with this release.
4. Refresh the site online, then relaunch the Home Screen app.
5. Check profiles, progress, guides, sessions and provider imports.
6. Export a fresh v1.4 backup after confirming the migration.

v1.4 limitations:
- No full CBZ/CBR/EPUB/PDF image reader.
- No page auto-detection or automatic completion.
- No live OPDS feed browsing or download manager.
- No cloud sync, community guide moderation or account authentication.
- No physical iPhone/Safari testing in this build.
