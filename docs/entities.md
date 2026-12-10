# Entities

Key fields only. `L` = `{ en, ar }` bilingual text. Every seeded row has `seed: true`.

```mermaid
erDiagram
  Producer ||--|| RegistryRecord : "captures"
  Producer ||--o{ ComplianceCheck : "declares"
  Producer ||--o{ Product : sells
  Producer ||--o{ QRCode : has
  Producer ||--o| StallDesign : "designs (P1)"
  StallDesign }o--|| Zone : in
  Zone }o--|| Event : of
  Producer ||--o{ PickupSlot : opens
  Producer ||--o{ PalmSponsorship : offers
  Visitor ||--o{ Order : places
  Order ||--o{ OrderItem : contains
  OrderItem }o--|| Product : of
  Order ||--o| PickupBooking : "may have"
  PickupBooking }o--|| PickupSlot : in
  Visitor ||--o{ PalmSponsorship : sponsors
  Visitor ||--o{ Follow : follows
  Visitor ||--o{ Stamp : collects
  Stamp }o--|| PassportSite : at
  Visitor ||--o{ TourBooking : books
  TourBooking }o--|| YouthProfile : with
  YouthProfile ||--o{ Credential : holds
  YouthProfile ||--o{ Shift : takes
  Shift }o--|| Producer : "at stall of"
  QRCode ||--o{ QRScan : logs
  ImpactEvent }o--o| Producer : about
  ImpactEvent }o--o| YouthProfile : about
```

| Entity | Key fields |
|---|---|
| **Producer** | id, slug, name L, village (Al Dhafra list), category, whatsapp, story L, status (draft/live/paused), lang_pref |
| **RegistryRecord** | producer_id, palms_declared, varieties[], family_members_involved, festivals_attended[], consent_to_share (bool), completeness % |
| **ComplianceCheck** | producer_id, item (trade_licence, adafsa_farm_reg, food_handler, home_food), status (yes/no/unsure), ref_no, reviewed_by, reviewed_at |
| **Product** | id, producer_id, name L, unit L, price, kind (product/box/rutab/visit), requires_licence, restricted (bool), ai_draft (bool), stock |
| **VoiceDraft** | id, producer_id, transcript, lang, drafts_json, confirmed_at |
| **QRCode** | code, target (producer/site), producer_id?, site_id?, placement (stall/farm/poster) |
| **QRScan** | code, ts, visitor_id?, phase |
| **Event** | id, name L, starts, ends, place L, source_url, confidence (high/medium/low/verify) |
| **Zone** | id, event_id, name L, layout (x, z, w, d), illustrative (bool) |
| **StallTemplate** | id (tent/arish/canopy), name L, params |
| **StallDesign** (P1) | id, producer_id, zone_id, template_id, colour, sign_text, prototype (always true) |
| **Visitor** | id, name, phone, origin (uae_national/uae_resident/gcc/other/not_stated), lang |
| **Follow** | visitor_id, producer_id, ts, channel (whatsapp) |
| **Order** | id, visitor_id, producer_id, type (stall/reorder/box/preorder), phase (festival/after/july/offseason), fulfilment (pickup/partner/delivery), status, total, created_at |
| **OrderItem** | order_id, product_id, qty, price |
| **PickupSlot** | id, producer_id, date, window, capacity, booked |
| **PickupBooking** | id, order_id, slot_id, status (booked/collected/no_show) |
| **PalmSponsorship** | id, producer_id, visitor_id, palm_tag, season, amount, status, updates_count |
| **YouthProfile** | id, name, town, languages[], roles[], badges[], rate |
| **Credential** | youth_id, type (volunteers_ae_id/dct_guide_licence), ref, self_declared (bool), verified_at? |
| **Shift** | id, producer_id, role, start, end, youth_id?, check_in, check_out, pay |
| **TourBooking** | id, visitor_id, youth_id, station (liwa/madinat_zayed), arrival_time, destination (producer/site), status, check_in, check_out, fee, youth_payout |
| **PassportSite** | id, name L, area L, type, source_url?, confidence |
| **Stamp** | visitor_id, site_id, ts, via_qr |
| **Update** (P1) | producer_id, template, audience, sent_count |
| **ImpactEvent** | id, type (order/preorder/sponsorship/visit/pickup/youth_hours/stamp/scan), amount, hours?, producer_id?, youth_id?, phase, origin, seed (bool), live (bool), created_at. An append-only ledger that `/impact` reads |

Data we must **not** seed as fact (research "could not verify"): Al Dhafra palm totals, registered family business counts, regional visitor origin, stall fees, Al Dhafra camel dairies. The platform collects these through RegistryRecord, Visitor.origin and ComplianceCheck.
