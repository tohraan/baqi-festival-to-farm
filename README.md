# Baqi · باقي: from festival to farm

**Tatweer hackathon · Track 2 (Community) · "From visitors to opportunity"**

Liwa 2026 drew 700,000+ visits in 23 days (Abu Dhabi Media Office). When the festival closes, the buyer–farmer link closes with it. Baqi is the producer-side layer that keeps it: a QR on the stall leads to reorders, adopt-a-palm, July rutab pre-orders with farm pickup, and paid station-to-farm hosting for local youth. An impact ledger shows who in Al Dhafra gained what.

> **Prototype.** All producers, people and numbers are **fictional seed data** unless cited. Stall applications stay with the **official Liwa festival app**; the stall designer is a prototype for planning only. Payments are a demo checkout; licences and credentials are self-declared.

## Demo path (5 min, see `docs/demo-flow.md`)
`/` → `/producer/onboard` (voice-to-listing in Arabic) → `/producer/qr` → `/p/umm-saeed` → clock "+30 days" → `/p/umm-saeed/order` & `/adopt` → `/producer` → clock "July" → `/p/umm-saeed/rutab` → `/go` → `/go/guide/hamad` → `/youth` (accept, check in/out) → `/impact`

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind v4 · react-three-fiber (stall designer) · `qrcode.react` · API routes (`/api/listing-draft`, `/api/impact`) · client state persisted in localStorage · AR/EN with RTL.

## Run
```bash
npm install
npm run dev
```

## Docs
`docs/` has the research (with sources and confidence tags), sitemap, pages, actions + metric definitions, entities, demo script, positioning vs existing channels, and cut list.
