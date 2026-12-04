# FontFind

A static, private font preview workspace. No dependencies or backend.

## Deploy
Import this repository in Vercel, select Other as framework, leave build command empty and serve the repository root. Alternatively enable GitHub Pages from main / root. Use HTTPS for local font access and file hashing.

## Features
Installed font enumeration on supported desktop browsers, font file imports, live previews, search, favourites, comparison, grid/list and logo/poster/web preview layouts.

## Testing checklist
Test Chrome/Edge font permissions (allow and deny), unsupported browsers, valid and invalid font imports, Unicode previews, search, favourites persistence, comparison, mobile layout and keyboard navigation.

## Limitations
Browser samples are generic font families, not detected fonts. Installed font rendering depends on browser font resolution. Imported fonts are session-only. Favourites store identifiers locally. Glyph coverage, project collections, font metadata, dedicated SEO pages and large-library virtualization are future work. No browser end-to-end tests have been run.
