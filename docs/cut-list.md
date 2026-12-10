# Cut list and honest fakes

## P0 spine (never cut)
Onboarding with voice-to-listing (+ checklist + registry fields) → QR producer page → orders / rutab pre-order + pickup / adopt-a-palm → station-to-farm youth host booking → impact dashboard.

**On moving 3D to P1: agreed.** Judges score who gains, what, and proof; the 3D map shows none of the three, and the official app owns stalls anyway. One caveat: it's the most visual element. If the P0 spine is done with more than 3 h to spare, add the **3D stall preview only** (one stall, 3 templates) on `/producer/stall` before the full venue map. It costs about 1 h and makes a strong slide.

## Cut order (first to go → last)
1. `/organizer/sites` suitability overlay (P2)
2. `/itinerary` (P2)
3. Simulated footfall on 3D map ("digital twin" wording goes with it)
4. `/organizer/venue` 3D bookings view
5. `/map` visitor 3D map → replace with a zone list
6. `/producer/stall` 3D → a 2D template picker card
7. `/youth/shifts` (keep the booking flow, which is P0)
8. `/calendar` → a static section on `/`
9. `/passport` page → keep stamp collection on `/p/:slug` and the stamps metric
10. `/producer/updates` → one hard-coded WhatsApp preview
11. `/organizer/registry` page → mention it in the script and keep the fields in onboarding
12. `/me` → a confirmation screen is enough
13. `/producer/pickups` editor → seed fixed slots

## Fake or simulate, and how we label it

| Thing | How we fake it | On-screen label |
|---|---|---|
| Voice-to-listing | Browser speech recognition (ar-AE) + a rule-based parser in `/api/listing-draft`; a pre-recorded sample clip with a canned transcript as fallback | "AI draft, please confirm" |
| Payments | No PSP; order goes straight to "confirmed" | "Demo checkout, no money moves" |
| WhatsApp | `wa.me` deep links + a rendered message preview; no Business API | "Opens WhatsApp" |
| Auth | Persona switcher | "Demo personas (fictional)" |
| Seed ledger | Deterministic generator, `seed: true` rows | "Seed data, illustrative" badge on every chart |
| Time passing | Demo clock sets the phase for new rows | Clock chip always visible: "Demo time: July" |
| Licence/credential checks | Self-declared; nothing queried against TAMM, ADAFSA, DCT or Volunteers.ae | "Self-declared, not verified" |
| 3D venue / stall layout | Invented grid of zones | "Prototype layout, not the official site plan" |
| Footfall (if kept) | Random-walk simulation | "Simulated", and only then "digital twin" |
| Train arrival | Visitor types it; no timetable API | none needed |
| Real events in calendar | Copied from research with source + confidence | "(verify)" on unverified dates |

## Never fake
Official numbers without a citation; regional visitor origin, palm totals or family-business counts; real producer, family or org names or logos; any claim that we process stall applications.
