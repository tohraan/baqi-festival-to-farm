# Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (Next.js client components)"]
    Store["Store (React context)\nlocalStorage baqi-demo-v3"]
    Sim["lib/sim.ts\ncrowd model (simulated)"]
    Twin["Twin3D (r3f)\nzones · plots · stalls · walkers · route"]
    Plan["PlanView (SVG)\nplot picker · layout editor"]
    Stall["StallPreview (r3f)\nplot envelope + stall"]
  end
  subgraph Server["Next.js route handlers"]
    LD["/api/listing-draft\nArabic transcript → product drafts"]
    IM["/api/impact\nledger metrics"]
    TW["/api/twin\nsimulated zone snapshot"]
  end
  Store --> Twin & Plan & Stall
  Sim --> Twin
  Sim --> TW
  Voice["Web Speech API ar-AE"] --> LD
```

## Modules
| File | Role |
|---|---|
| `lib/types.ts` | Producer, Product, Youth, ImpactEvent, and the market entities Zone, Plot, StallDesign, Application, Shift |
| `lib/venue.ts` | Illustrative grounds (140 × 90 m), plot generator, seeded applications and shifts, `routeTo()`, `checkDesign()` plot rules |
| `lib/sim.ts` | Deterministic crowd model: occupancy(zone, minute) = capacity × evening curve × zone weight + seeded noise. Levels, heat colours, alert thresholds (on ≥ 85%, off < 70%) |
| `lib/useSim.ts` | Sim clock: 1 simulated minute every 2 s, with presets |
| `lib/store.tsx` | All state, persisted on the device; `log()` appends to the impact ledger |
| `lib/impact.ts` | Ledger → metrics (M1–M11 in docs/actions.md) |
| `lib/roles.ts` | The four roles, their home and menus; role inferred from the path |
| `components/Twin3D.tsx` | The digital twin. Zones coloured by crowding, plots by status, stalls built from each exhibitor's design, instanced walkers (≤1,400) whose count follows occupancy |
| `components/PlanView.tsx` | Top-down plan, drag to move plots (0.5 m snap) |
| `components/StallPreview.tsx` | One stall inside its plot's envelope, neighbours, aisle, canvas-texture sign (Arabic shaped by the browser) |

## Data flow across roles
1. The organizer edits plots (`/admin/layout`) → `plots` in the store.
2. The exhibitor holds a free plot (`/producer/plot`) → plot `held`, default design sized to the plot.
3. The exhibitor edits the design; the sliders stop at the plot limits and `checkDesign()` must pass → Application `pending`, plot `pending`.
4. The organizer approves (`/admin/applications`) → plot `approved` → the stall is built in the visitor twin.
5. Crowd alert (`/admin`) → "Send a steward" creates a Shift for a free youth → it shows in `/youth` → check-out writes `youth_hours` to the ledger.

## What is real and what is simulated
- **Real behaviour:** every state change above, the voice-to-listing parser, the ledger maths, routing, the rules check, the QR.
- **Simulated:** crowd numbers, footfall, the layout, fees, and the seed producers and ledger rows. All are labelled in the UI.
- **Production path:** the store becomes a database with per-role sign-in (the organizer sees all; an exhibitor sees its own plot). `/api/twin` becomes the ingestion point for gate counters or ticket scans. Approvals and shifts send WhatsApp messages.
