# Brock Webring

A small static directory and embeddable webring badge. No dependencies or build step.

Run `npm run dev` and open http://localhost:3000.

## Members and navigation

Add registered members to `ring-data.mjs` with a unique `id`, name, and HTTPS URL. The directory and clickable ring graph both render from this list. The homepage includes a static single-member fallback for browsers without JavaScript. Search filters the directory and dims nonmatching graph nodes. `go.html?site=loic&direction=next` and `direction=previous` redirect to the adjacent member and wrap at either end. A single-member ring loops to itself. Unknown members or directions show a directory link rather than redirecting.

## Badge

The homepage previews the transparent, 180 × 56 badge and generates a copyable iframe snippet using the current hosting URL. Deploy the site first, then copy the snippet from that deployed page; localhost snippets only work locally. Change `site=loic` to the registered member's ID for each website. The arrows navigate the containing page, and the central fingerprint links to the webring homepage. Static hosting must allow `widget.html` to be embedded by other websites (avoid an X-Frame-Options DENY/SAMEORIGIN header or a restrictive frame-ancestors policy on that file).

Badger artwork: existing project SVG sourced from https://gobadgers.ca/images/responsive_2020/logo_main_2022.svg (Brock University Athletics). This is different from the circular badger reference supplied in chat.

The current badge uses `fingerprint.svg`, a lightweight vector interpretation of the fingerprint reference provided in chat, rather than an exact extraction of the original mark.
