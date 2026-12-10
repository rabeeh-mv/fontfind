# FontFind

A static, private font preview workspace. No dependencies or backend.

## Deploy
Import this repository in Vercel, select Other as framework, leave build command empty and serve the repository root. Alternatively enable GitHub Pages from main / root. Use HTTPS for local font access and file hashing.

## Features
Installed font enumeration on supported desktop browsers, font file imports, live previews, search, favourites, comparison, grid/list and logo/poster/web preview layouts.

## Testing checklist
Test Chrome/Edge font permissions (allow and deny), unsupported browsers, valid and invalid font imports, Unicode previews, search, favourites persistence, comparison, mobile layout and keyboard navigation.

## Limitations
Browser samples are generic font families, not detected fonts. Installed font rendering depends on browser font resolution. Imported fonts are session-only. Favourites store identifiers locally. Glyph coverage, project collections, font metadata, large-library virtualization are future work. No browser end-to-end tests have been run.


## SEO and Google Analytics
- Production canonical origin: https://fontfind-pi.vercel.app
- Sitemap: https://fontfind-pi.vercel.app/sitemap.xml
- Search Console: add the URL-prefix property, verify ownership, submit sitemap.xml and inspect the homepage.
- Create a GA4 web stream for the production origin and put its G- Measurement ID in analytics.js.
- In the web stream's Enhanced measurement settings, turn off site search and form interactions (or all enhanced measurement for the strictest tracking). Do not enable user-provided data collection.
- Test by accepting analytics on the production site and viewing Realtime/DebugView. The tag does not load before opt-in, and does not load at all until a valid Measurement ID is configured.
- Custom events contain only action names. Never pass users' font names, file contents, preview text or search terms.
- Track organic traffic, engaged sessions, installed font loads, imports and comparisons. No ranking is guaranteed by these changes.
