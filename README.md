# Athevia Website

Public marketing and support website for Athevia — adaptive training for running, cycling and swimming.

## Pages

- `/` — product marketing website
- `/privacy/` — privacy policy for App Store Connect
- `/support/` — public support page for App Store Connect
- `/dashboard/` — private authenticated analytics dashboard backed by Supabase

## App Store download URL

The App Store URL is configured in `docs/assets/site.js` (with an identical copy in `assets/site.js`):

```js
const APP_STORE_URL = "";
```

While it is empty, the site shows Athevia as coming soon and collects launch emails. At launch, set it to `https://apps.apple.com/app/id6814065390`: both signup forms become "Download on the App Store" buttons. Keep both copies of the file in sync, and bump the `site.js?v=` query in both `index.html` files.

## Launch waitlist

The signup forms call the Supabase function `join_waitlist()`, defined in `supabase/migrations/20261225000000_launch_waitlist.sql`. Emails go to the `launch_waitlist` table, which visitors cannot read. View or export them in the Supabase Table Editor.

The Athevia Supabase project must be running, not paused, for signups to work.

## Hosting on Cloudflare

The site is served from `docs/` by a static-assets Worker named `athevia-website`, set up in `cloudflare.config.ts`.

```sh
npm install
npx cf auth login   # first time only
npm run deploy
```

- Home: `https://athevia.whomayank.com/`
- Privacy: `https://athevia.whomayank.com/privacy/`
- Support: `https://athevia.whomayank.com/support/`

Deploys are manual: merging to `main` does not update Cloudflare.

### Old GitHub Pages address

GitHub Pages still publishes `docs/` from `main` at `https://m-scudder.github.io/athevia-website/`. Keep it on until the privacy and support URLs in App Store Connect, and any links inside the app, use the new address.

## Content and screenshots

The homepage uses its own stylesheet, `assets/landing.css`, and the cropped screenshots in `assets/landing/`. Privacy, support and 404 use `assets/styles.css`. The Archivo font is self-hosted in `assets/fonts/`.

`assets/landing/watch-run.webp` is a mockup built from the iPhone app. Replace it with a real Apple Watch capture before launch.

`docs/` is the publishing source. The root homepage, assets, privacy and support pages mirror it so either Pages source serves a complete site. Keep both copies in sync when editing.

Preview with `python -m http.server 8000 --directory docs`, then open `http://localhost:8000/`.


## Analytics dashboard

The analytics dashboard lives at `/dashboard/` and is mirrored into `docs/dashboard/` for the current GitHub Pages layout.

The dashboard is connected to a JWT-protected Supabase Edge Function. Only users present in the server-side `analytics_admins` allowlist can read analytics or athlete plan data. Athlete drill-downs are derived from the latest immutable cloud backup revision and expose plan structure/completion without exposing GPS routes or free-form health text. See [ANALYTICS_DASHBOARD.md](ANALYTICS_DASHBOARD.md) for the architecture and security contract.
