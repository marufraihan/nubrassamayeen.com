# nubrassamayeen.com

Website for Nubras Samayeen, migrated from Wix (November 2026).

- **web/** — the website (Astro, static). Content comes from Sanity at build time.
- **studio/** — the CMS (Sanity Studio), served at **/studio** on the live site.
- **content/** — the content imported from Wix and the CV (kept for reference).
- **functions/** — serves the CMS at /studio (sends unknown /studio/... URLs to the CMS app).
- **build.sh** — what Cloudflare Pages runs: builds the CMS and the site into `web/dist`.

## Editing content
Open `https://www.nubrassamayeen.com/studio`, log in, edit, press **Publish**.
A webhook tells Cloudflare Pages to rebuild; changes are live in about 1–2 minutes.

Each page (Academic Engagements, Publications, …) has **Heading & tabs** (the tab order) and **Entries**.
An entry shows under the tab whose name matches its *Category*. Tabs with no entries show “To be updated soon”.

## Hosting
- Cloudflare Pages project `nubrassamayeen` (account plus.maruf@gmail.com), connected to this repo, branch `main`.
- Build command `bash build.sh`, output directory `web/dist`.
- Sanity project `12fbxutl` (“Nubras Samayeen”), dataset `production`.

## Local development
```
cd studio && npm install && npm run dev   # CMS at http://localhost:3333/studio
cd web && npm install && npm run dev      # site at http://localhost:4321
```
