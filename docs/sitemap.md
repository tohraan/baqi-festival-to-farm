# Sitemap: "Baqi" (باقي, "what remains"): festival-to-farm platform

Anchor event: **Liwa International Festival 2027, 11 Dec 2026 – 2 Jan 2027** (research A1, high).
Positioning: the producer-side layer that turns festival contact into later sales. Stall applications stay in the **official festival app** (research A3, medium); our stall designer and 3D venue map are a labeled **prototype for pre-visit planning and stall design**, not a booking replacement. See [positioning.md](positioning.md).

Priority: **P0** must demo · **P1** should · **P2** nice. Every page is AR (RTL) + EN.

## Route map

```mermaid
flowchart LR
  L["/ Landing + persona switcher P0"]

  subgraph V[Visitor]
    P["/p/:slug Producer page, QR target P0"]
    PO["/p/:slug/order Reorder / box P0"]
    PR["/p/:slug/rutab Rutab pre-order + pickup slot P0"]
    AP["/p/:slug/adopt Adopt a palm P0"]
    G["/go Station-to-farm: pick station, date P0"]
    GB["/go/guide/:id Book youth host P0"]
    ME["/me My orders, palms, pickups P1"]
    PS["/passport Stamps by site P1"]
    CAL["/calendar Year-round calendar P1"]
    MAP["/map 3D venue map, prototype P1"]
    IT["/itinerary Itinerary builder P2"]
  end

  subgraph PD[Producer]
    ON["/producer/onboard 4 steps P0"]
    PDash["/producer Dashboard P0"]
    QR["/producer/qr QR poster P0"]
    PU["/producer/pickups Pickup slots P1"]
    UP["/producer/updates Notify buyers and adopters P1"]
    SD["/producer/stall 3D stall designer, prototype P1"]
  end

  subgraph Y[Youth]
    YJ["/youth/join Sign-up + credentials P0"]
    YD["/youth Requests, hours, earnings P0"]
    YS["/youth/shifts Stall-host shifts P1"]
  end

  subgraph O[Organizer]
    IMP["/impact Impact dashboard P0"]
    REG["/organizer/registry Producer data + export P1"]
    OV["/organizer/venue 3D bookings view, prototype P1"]
    SITE["/organizer/sites Next-event suitability P2"]
  end

  L --> ON --> QR --> P
  L --> P
  P --> PO & PR & AP
  P -.stamp.-> PS
  PR --> G --> GB --> YD
  ON --> PDash --> PU & UP
  PDash --> SD --> OV
  YJ --> YD
  PO & PR & AP & GB & YD --> IMP
  ON --> REG
```

## Pre-festival to post-festival timeline

```mermaid
flowchart LR
  B["BEFORE VISIT<br/>Nov – 10 Dec<br/>/producer/onboard · /producer/qr<br/>/producer/stall P1 · /go plan train trip"]
  D["DURING FESTIVAL<br/>11 Dec – 2 Jan<br/>QR at stall → /p/:slug<br/>buy · follow · stamp · adopt palm"]
  A["WITHIN 30 DAYS AFTER<br/>3 Jan – 1 Feb<br/>/producer/updates → /p/:slug/order<br/>reorders, boxes, repeat buyers"]
  OFF1["OFF-SEASON<br/>Feb – Jun<br/>farm visits via /go<br/>small marine events Feb–Mar (medium)<br/>May–Jun: no events found"]
  JUL["JULY: LIWA DATE FESTIVAL<br/>about 10 days, ~80k visitors (2026, high)<br/>2027 dates unverified (verify)<br/>/p/:slug/rutab pre-order + farm pickup<br/>train → /go host booking"]
  SEP["GAP: late Aug – Sep<br/>no events found (medium-low)<br/>adopter harvest updates, boxes"]
  B --> D --> A --> OFF1 --> JUL --> SEP -->|Oct Dates Festival, then Liwa 2028| B
```

## Route list

| Path | Role | Pri | Purpose |
|---|---|---|---|
| `/` | all | P0 | Pitch in one screen, "who gains" teaser, persona switcher (no real auth) |
| `/producer/onboard` | producer | P0 | 4 steps: profile + data capture → licence/food-safety checklist → voice-to-listing → publish + QR |
| `/producer` | producer | P0 | Orders, pre-orders, pickups, adopters, before/after earnings |
| `/producer/qr` | producer | P0 | Printable bilingual QR poster for the stall |
| `/producer/pickups` | producer | P1 | Set rutab pickup slots (day, time window, capacity) |
| `/producer/updates` | producer | P1 | Send "rutab ready / new box" update to followers via WhatsApp deep link |
| `/producer/stall` | producer | P1 | 3D stall design (template + colours + sign), prototype, complements the official app |
| `/p/:slug` | visitor | P0 | QR target: story, products, follow, stamp, buy |
| `/p/:slug/order` | visitor | P0 | Reorder / seasonal box, delivery or pickup, origin field |
| `/p/:slug/rutab` | visitor | P0 | Rutab pre-order with farm-pickup slot |
| `/p/:slug/adopt` | visitor | P0 | Adopt-a-palm sponsorship (1 year) |
| `/go` | visitor | P0 | Arrive by train (Liwa or Madinat Zayed station), pick date, see youth hosts |
| `/go/guide/:id` | visitor | P0 | Youth host profile, credentials, book |
| `/me` | visitor | P1 | My orders, pickups, palms, stamps |
| `/passport` | visitor | P1 | Stamps by site across the region |
| `/calendar` | visitor | P1 | Year-round calendar: real events (sourced) + producer events |
| `/map` | visitor | P1 | 3D venue map, prototype (data illustrative) |
| `/itinerary` | visitor | P2 | Multi-site day plan from station |
| `/youth/join` | youth | P0 | Roles, town, Volunteers.ae ID, DCT guide-licence status, availability |
| `/youth` | youth | P0 | Booking requests, accept, check in/out, hours, earnings, badges |
| `/youth/shifts` | youth | P1 | Pick stall-host shifts with producers |
| `/impact` | organizer | P0 | Who gains what; every metric computed from our own records |
| `/organizer/registry` | organizer | P1 | Producer data captured at onboarding; CSV export |
| `/organizer/venue` | organizer | P1 | All stall designs on 3D venue map, prototype |
| `/organizer/sites` | organizer | P2 | Transparent weighted overlay for next-event sites |
| `/api/listing-draft` | system | P0 | Transcript → draft products |
| `/api/impact` | system | P0 | Metrics JSON (same maths as `/impact`) |
