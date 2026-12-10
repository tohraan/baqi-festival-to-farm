# Pages

Conventions: AR default for producer screens, EN for visitors, toggle everywhere. Mobile-first. Every screen showing seed data carries a **"Seed data, illustrative"** badge. "R/W" = data read / written (entities in [entities.md](entities.md)). Positioning vs official channels: [positioning.md](positioning.md).

---

## P0: must demo

### `/` Landing
- **Purpose:** the pitch in one screen; enter as any persona.
- **Who:** everyone.
- **Blocks:** hero ("700,000+ visits to Liwa 2026; most value leaves with them", source linked); the 5-step chain; who-gains cards (producer / youth / visitor / region); live mini-KPIs from `/api/impact`; persona switcher (Umm Saeed, Noura, Hamad, Organizer).
- **Actions:** pick persona → role home; toggle AR/EN; toggle the demo clock (Festival / +30 days / July).
- **R/W:** R ImpactEvent. W session persona, clock.
- **States:** none needed.

### `/producer/onboard` Onboarding (4 steps, target under 2 min)
- **Purpose:** an Arabic-first, voice-first path from "no presence" to a live page with QR.
- **Who:** producer (or a family member or youth helper).
- **Blocks:**
  1. **Profile + data capture:** name, village (Al Dhafra list), WhatsApp, category; registry fields: palm count, main varieties (Dabbas, Khalas, Fard, Khenaizi…), family members involved, festivals attended. All optional apart from name and WhatsApp.
  2. **Licence / food-safety checklist:** trade licence (Tajer / productive-family activity) yes/no + number; ADAFSA farm registration; food handler or home-food status; the product types they sell. This is self-declared. Products that need a licence the producer doesn't hold are set to **"pickup / whole fruit only" or hidden** until an organizer reviews them (rule to verify, research D).
  3. **Voice-to-listing:** hold the mic, speak in Arabic → transcript → draft product cards (name, unit, price) tagged "AI draft, please confirm". Text fallback, plus a sample clip.
  4. **Publish:** preview the page → publish → QR.
- **Actions:** next/back; record; edit a draft card; publish.
- **R/W:** W Producer, RegistryRecord, ComplianceCheck, Product; R StallTemplate (none).
- **States:** mic denied → text box + sample clip; empty transcript → "try saying: 'Dabbas dates, 1 kilo, 30 dirhams'"; missing licence → amber banner that explains which products are limited.

### `/producer` Producer dashboard
- **Purpose:** show the family what came in after the festival.
- **Blocks:** before/after card (festival-only vs festival + after, illustrative); orders list (new / ready / done); upcoming pickups; adopters; followers count; QR scans → page views → orders funnel.
- **Actions:** mark order ready; open WhatsApp chat (`wa.me`); go to QR; go to pickups.
- **R/W:** R Order, PickupBooking, PalmSponsorship, Follow, QRScan. W Order.status.
- **States:** no orders yet → "Print your QR for the stall"; offline → cached list.

### `/producer/qr` QR poster
- **Purpose:** a printable A5 bilingual poster for the stall table.
- **Blocks:** QR code, farm name AR/EN, "Scan to reorder after the festival / امسح لتطلب بعد المهرجان".
- **Actions:** print; download PNG; share to WhatsApp.
- **R/W:** R Producer, QRCode.

### `/p/:slug` Producer page (QR target)
- **Purpose:** the bridge from stall to later sales.
- **Who:** visitor (no account needed).
- **Blocks:** story + photos; products; seasonal strip ("Rutab pre-orders open Jul", "Adopt a palm"); follow button; "Collect stamp" (only when the scan source is a stall or farm QR); WhatsApp button; "Visit the farm" → `/go`.
- **Actions:** follow; collect stamp; add to order; go to rutab / adopt / go.
- **R/W:** R Producer, Product. W QRScan, Follow, Stamp.
- **States:** product sold out; producer paused ("back in July"); unknown slug → 404 with a link to the producer list.

### `/p/:slug/order` Reorder / box
- **Purpose:** buy again after leaving Liwa.
- **Blocks:** cart; fulfilment (farm pickup / pickup at a partner point / delivery if the producer offers it); name + phone; **"Where are you visiting from?"** (optional: UAE national / UAE resident / GCC / other); demo-checkout notice.
- **Actions:** place order → confirmation + WhatsApp message preview to the producer.
- **R/W:** W Order, OrderItem, Visitor, ImpactEvent.
- **States:** product needs a licence the producer doesn't hold → not orderable; the "no money moves" label is always shown.

### `/p/:slug/rutab` Rutab pre-order + pickup
- **Purpose:** perishables sold ahead and collected at the farm (rutab is hard to ship, research B1).
- **Blocks:** variety + kg; harvest window (est.); pickup slot picker (producer-set capacity); "Coming by train? Add a host" upsell → `/go`.
- **Actions:** reserve slot + pre-order.
- **R/W:** R PickupSlot. W Order(type=preorder), PickupBooking, ImpactEvent.
- **States:** slot full; harvest date moved → notify buyer.

### `/p/:slug/adopt` Adopt a palm
- **Purpose:** a year-round relationship and cash before the harvest.
- **Blocks:** what you get (share of harvest at pickup, photo updates, invite to first pick); the price (set by the producer); palm number/tag; terms ("harvest share is an estimate").
- **Actions:** sponsor → certificate card (shareable).
- **R/W:** W PalmSponsorship, ImpactEvent.
- **States:** no palms left for adoption this season.

### `/go` Station-to-farm
- **Purpose:** close the last mile from the new Liwa / Madinat Zayed stations (opened 30 Nov 2026, research A3).
- **Blocks:** station picker; date + train arrival time (entered by the visitor; we do not pull timetables); destination (farm pickup, producer, site); available youth hosts (licensed guides badged); note "Transport by licensed taxi or your hire car; hosts don't drive passengers (verify)".
- **Actions:** choose host → `/go/guide/:id`.
- **R/W:** R YouthProfile, Availability.
- **States:** no hosts that day → "request; we'll WhatsApp you"; arrival time outside host hours.

### `/go/guide/:id` Host profile + booking
- **Blocks:** name, town, languages, badges, hours logged, DCT licence status (self-declared, demo), rating; packages (station welcome + farm visit 2–3 h); price.
- **Actions:** book → request to youth.
- **R/W:** W TourBooking (status=requested).

### `/youth/join` Youth sign-up
- **Blocks:** roles (host, guide*, stall host, volunteer, performer, creator); town; languages; Volunteers.ae ID (optional); DCT guide-licence number (optional, needed for the "guide" role); availability.
- **Actions:** submit → `/youth`.
- **R/W:** W YouthProfile, Credential.
- **States:** "guide" ticked without a licence → saved as "host" with a "how to get licensed" link.

### `/youth` Youth dashboard
- **Blocks:** booking requests (accept/decline); today's job with check-in/check-out; hours + earnings this season; badges; next shifts.
- **Actions:** accept; check in; check out (logs hours); claim a badge.
- **R/W:** R/W TourBooking, Shift. W ImpactEvent.
- **States:** no requests → "pick a stall-host shift"; late check-out → note.

### `/impact` Impact dashboard
- **Purpose:** answers who gains, what they gain, and the proof.
- **Blocks:** headline "Kept in Al Dhafra"; producer revenue by phase (festival / +30d / off-season / July); repeat buyers; pickups; palms adopted; youth hours and earnings; stamps by site; visitor origin (self-reported, our users only); registry coverage; **live events from this demo session highlighted**; context box with official figures (700k visits, cited, not mixed into our metrics). Definitions panel ([actions.md](actions.md#impact-metric-definitions)).
- **Actions:** filter by phase / producer; download CSV; view `/api/impact` JSON.
- **R/W:** R ImpactEvent and source tables.
- **States:** seed badge always; zero live events → "Run the demo flow to add live events".

---

## P1: should

| Page | Purpose | Key blocks / actions | R/W | Notable states |
|---|---|---|---|---|
| `/producer/pickups` | Set rutab pickup capacity | Day × window grid, capacity per slot; close slot | W PickupSlot | Overbooked slot |
| `/producer/updates` | Bring buyers back | Templates ("Rutab ready", "New box"); audience (followers, adopters, past buyers); opens one `wa.me` link per contact, or a list | W Update | No followers yet |
| `/producer/stall` | **Prototype**: pre-visit planning and stall design; the official app still handles applications | 3 templates (tent, arish, canopy), colours, sign text; 3D preview; save design | W StallDesign | WebGL unsupported → 2D card |
| `/me` | Visitor's hub | Orders, pickups, palms, stamps; phone-based lookup (demo: persona) | R all visitor rows | Empty → "Scan a stall QR" |
| `/passport` | Region beyond the grounds | Abstract Al Dhafra map, sites, stamps collected, "next nearest site" | R PassportSite, Stamp | No stamps |
| `/calendar` | Year-round reasons to return | Real events with source + confidence, producer events (pickups, farm days), Sep gap shown | R Event | Unverified dates tagged (verify) |
| `/map` | Visitor wayfinding at the grounds | 3D map of zones and stalls; tap stall → `/p/:slug`. Layout illustrative, not the real plan | R StallDesign, Zone | WebGL fallback list |
| `/youth/shifts` | Youth ↔ producer stalls | Open shifts by producer; take shift | W Shift | Shift taken |
| `/organizer/registry` | Fill the missing-data gap | Producers, palms declared, varieties, licence status, completeness %; CSV | R RegistryRecord, ComplianceCheck | Incomplete records flagged |
| `/organizer/venue` | Organizer overview, prototype | All saved designs on the 3D map; zone fill %. "Digital twin" only if simulated footfall is on (labeled) | R StallDesign | n/a |

## P2: nice
`/itinerary` (station → farm → site → station, a day plan) · `/organizer/sites` (transparent weighted overlay with sliders, weights shown, not ML) · competition-entry badge on producer page.
