# Actions

Metric codes refer to [definitions below](#impact-metric-definitions). Every metric comes from our own tables; no metric uses a number we don't hold.

| # | Actor | Trigger | Result | Entities touched | Metric |
|---|---|---|---|---|---|
| A1 | Producer | Submit profile + registry fields | Producer created; registry record saved | Producer, RegistryRecord | M10 |
| A2 | Producer | Complete licence/food-safety checklist | Compliance status per product type; restricted products flagged | ComplianceCheck, Product | M10 |
| A3 | Producer | Hold mic, speak | Transcript → draft products ("AI draft") | VoiceDraft, Product(draft) | n/a |
| A4 | Producer | Confirm/edit draft card | Product live | Product | n/a |
| A5 | Producer | Publish page | Page live, QR generated | Producer, QRCode | n/a |
| A6 | Producer | Print/share QR | Poster PNG | QRCode | n/a |
| A7 | Producer | Save stall design (P1, prototype) | Design stored; shows on 3D map | StallDesign | n/a |
| A8 | Producer | Mark order ready / done | Buyer gets WhatsApp preview | Order | M1 |
| A9 | Producer | Open rutab pickup slots | Slots bookable | PickupSlot | M5 |
| A10 | Producer | Send update to followers (P1) | `wa.me` links queued | Update, Follow | M4 (indirect) |
| A11 | Visitor | Scan stall QR | Scan logged with source + site | QRScan | M8, M9 |
| A12 | Visitor | Follow producer | Follower added | Follow, Visitor | M4 |
| A13 | Visitor | Collect stamp | Stamp at site | Stamp | M8 |
| A14 | Visitor | Order during festival | Order (phase=festival) | Order, OrderItem, ImpactEvent | M1, M9 |
| A15 | Visitor | Reorder / box after 2 Jan | Order (phase=after) | Order, ImpactEvent | M1, M2, M3 |
| A16 | Visitor | Rutab pre-order + pick slot | Pre-order + pickup booking | Order, PickupBooking, ImpactEvent | M1, M2, M5 |
| A17 | Visitor | Adopt a palm | Sponsorship + certificate | PalmSponsorship, ImpactEvent | M1, M6 |
| A18 | Visitor | Choose station + date, pick host | Booking request | TourBooking | n/a |
| A19 | Youth | Accept booking | Booking confirmed; visitor notified | TourBooking | n/a |
| A20 | Youth | Check in / check out | Hours logged, earning accrued | TourBooking, ImpactEvent | M7 |
| A21 | Youth | Sign up with credentials | Profile with role gating (guide needs licence) | YouthProfile, Credential | n/a |
| A22 | Youth | Take stall-host shift (P1) | Shift assigned | Shift | M7 (on check-out) |
| A23 | Visitor | Pick up rutab at farm | Pickup completed | PickupBooking, ImpactEvent | M5 |
| A24 | Visitor | Self-report origin (optional, at checkout/stamp) | Origin stored | Visitor | M9 |
| A25 | Organizer | Review restricted product | Approve / keep restricted | ComplianceCheck, Product | M10 |
| A26 | Organizer | Export registry / metrics CSV | File | RegistryRecord, ImpactEvent | M10 |
| A27 | Demo | Toggle demo clock | Sets "now" for new rows (festival / +30d / July) | session | labels only |

## Impact metric definitions

Festival window F = 11 Dec 2026 – 2 Jan 2027. "After" = created after 2 Jan 2027. All money is demo checkout in the prototype.

| Code | Metric | Formula (our data only) |
|---|---|---|
| M1 | Producer revenue by phase | Σ Order.total (status ≠ cancelled) + Σ PalmSponsorship.amount + Σ farm-visit fees, grouped by phase of `created_at` |
| M2 | **Sales retained after festival** | M1(after) ÷ M1(all), plus the absolute AED |
| M3 | Repeat buyers | Distinct Visitor with ≥1 order in F **and** ≥1 order after F |
| M4 | Followers kept | Distinct Follow rows; % of QR scanners who followed |
| M5 | Pickup bookings | Count PickupBooking by status (booked / collected / no-show) |
| M6 | Palms adopted | Count active PalmSponsorship; AED committed before harvest |
| M7 | Youth hours & earnings | Σ (check_out − check_in) on TourBooking + Shift; Σ payout to YouthProfile |
| M8 | Passport stamps by site | Count Stamp grouped by site |
| M9 | Visitor origin (our users) | Share of self-reported Visitor.origin among buyers; "not stated" shown. **Not** a regional figure |
| M10 | Registry coverage | Producers with complete RegistryRecord ÷ all; Σ palms declared; licence status counts |
| M11 | **Kept in Al Dhafra** | M1 for producers whose village is in Al Dhafra + M7 earnings for youth whose town is in Al Dhafra − platform fees (0 in pilot) |

Context figures (700k visits, 80k Date Festival visitors) are shown cited and apart from these metrics, never mixed into them.
