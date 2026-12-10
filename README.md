# Baqi · باقي: run the festival market better, keep it earning after

**Tatweer Hackathon, Edition 2 · Track 2 (Community) · "From visitors to opportunity"**
Live: https://tatweer-blond.vercel.app

Markets and events are where Al Dhafra families earn most of their year. Liwa 2026 drew 700,000+ visits in 23 days (Abu Dhabi Media Office), and when the festival closes the buyer–farmer link closes with it. Baqi is one tool for the four people in that market:

| Role | What they get | Start at |
|---|---|---|
| **Visitor** | A live digital twin of the grounds: which zones are quiet, queue minutes, a walking route to any stall; then reorders, adopt-a-palm and July rutab after the festival | `/visit` |
| **Exhibitor** (family farm, home producer) | Voice listing in Arabic, pick a plot (size, height limit, power, fee, expected footfall), design the stall in 3D inside the plot's limits, send for approval, QR for the stall, sales after the festival | `/producer` |
| **Youth crew** (16–25, from the region) | Paid market shifts (stewarding, stall help, info, parking) and station-to-farm hosting from the new Etihad Rail stations | `/youth` |
| **Organizer** (market operations) | Live ops with crowd alerts and send-a-steward, drag-to-edit layout of zones and plots, stall design approvals, shift posting, impact ledger | `/admin` |

Switch roles from **"Viewing as"** in the header.

> **Prototype honesty.** All producers, people and figures are **fictional seed data** unless cited. The market layout is **illustrative**, not the official site plan. Crowd numbers are **simulated** (`lib/sim.ts`); in use they would come from gate counters or ticket scans. Vendor registration for the official festival stays with the **official Liwa Festival app**: Baqi sits beside it. Payments are a demo checkout; licences are self-declared.

## Five-minute demo
1. `/producer/plot`: Umm Saeed picks plot D-2-3 → **Hold this plot and design**.
2. `/producer/stall`: design an arish stall. The rules check blocks lights (no power at this plot); untick, then **Send to the organizer**.
3. Viewing as Organizer, `/admin/applications`: **Approve**. Then `/admin`: the food court is at 96% at 20:15, so **Send a steward**.
4. Viewing as Visitor, `/visit`: Umm Saeed's stall is now on the map. **Find a stall** → **Route me**. Open the stall page and follow it.
5. Demo date **20 Jan** → reorder, **18 Jul** → rutab pre-order. Viewing as Youth: take a shift, check in and out. `/impact` shows who gained.

## Stack
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind v4 · three.js with react-three-fiber and drei (the twin, the stall designer) · SVG plan editor · `qrcode.react` · API routes `/api/listing-draft`, `/api/impact`, `/api/twin` · client state in localStorage · English and Arabic (RTL). See `docs/architecture.md`.

## Run
```bash
npm install
npm run dev
```

## Docs
`docs/product-design.md` (roles, pages, flows) · `docs/architecture.md` · `docs/research.md` (sources and confidence) · `docs/tatweer-guidelines.md` · `docs/demo-flow.md` · `docs/actions.md` (metric definitions) · `docs/entities.md` · `docs/positioning.md` · `docs/cut-list.md`
