# Winter Garden Paver Installation

Local SEO lead-generation microsite for homeowners in Winter Garden, Oakland, Horizon West, Windermere, and nearby West Orange County, Florida.

Planned custom domain: `wintergardenpaverinstallation.com`

This site is an estimate-request and lead-matching service. It does not present itself as a licensed contracting company, and it does not publish invented reviews, street addresses, or phone numbers.

## Configure before launch

Edit `src/lib/site.ts`:

- `phoneDisplay` and `phoneTel` — paste the CallRail tracking number here. Leave both blank to hide click-to-call.
- `email` — optional public inbox.

Lead forwarding:

- Set the `LEAD_WEBHOOK_URL` environment variable on the published app (Apps > App Secrets). When set, each stored lead is also POSTed as JSON to that URL.
- If the webhook routine requires authentication, also set `LEAD_WEBHOOK_SECRET`. The app then sends `Authorization: Bearer <secret>` with the JSON POST. Leave it unset when the webhook does not need a token.
- Do not put webhook secrets in client code.

The published app stores leads in its Postgres database (`cursor-app.json`). Locally, the same schema runs in PGlite under `.pglite/`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
```

`POST /api/leads` validates the estimate form, stores the lead, and returns a reference number such as `WG-ABC123`. There is no public page that lists other visitors' leads.

## Routes

- `/`
- `/pricing`
- `/about`
- `/contact`
- `/thank-you`
- `/services/driveway-pavers`
- `/services/pool-deck-pavers`
- `/services/patio-lanai-pavers`
- `/services/paver-sealing-repair`
- `/areas/winter-garden`
- `/areas/oakland`
- `/areas/horizon-west`
- `/areas/windermere`
- `/robots.txt`
- `/sitemap.xml`
- `POST /api/leads`
