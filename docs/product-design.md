# Baqi product design: four roles, one market

Status: working spec for the build from 11 Dec. Supersedes the route list in sitemap.md where they disagree.

## The idea in one line
Events and markets are where Al Dhafra families earn most of their year. Baqi runs that market better while it is open (a live digital twin of the grounds, plots and stalls, staffing) and keeps it earning after it closes (reorders, rutab pre-orders, visits).

Baqi sits **beside** the official Liwa Festival app. The official app keeps vendor registration and tickets. Baqi is the tool a market operator, its exhibitors, its youth crew and its visitors use day to day. The site layout in the twin is **illustrative**, not the official site plan, and every live number in it is **simulated** and labelled as such.

## Roles

| Role | Arabic | Who | What they come for | Home |
|---|---|---|---|---|
| Visitor | الزائر | Family from Abu Dhabi, Dubai, GCC, tourist | Find stalls, avoid crowds, buy, come back later | `/visit` |
| Exhibitor | العارض | Farm, home producer, craft family, food stall | Get a plot, design the stall, sell during and after | `/producer` |
| Youth | الشباب | 16–25 from Liwa, Madinat Zayed, Ghayathi | Paid shifts at the market, hosting visitors to farms | `/youth` |
| Organizer | المنظّم | Market operator / festival ops team | Lay out the grounds, approve stalls, run the day, prove impact | `/admin` |

Switching roles is a demo device: a "Viewing as" dropdown in the header. In a real deployment each role signs in separately and sees only its own menu.

## App shell (all roles)
- **Header:** logo (home), the role's own nav (below), demo date clock (14 Dec / 20 Jan / 18 Jul), language toggle, and a **"Viewing as" role dropdown** that lists the four roles with one-line descriptions.
- **Inbox:** a tray button with an unread count for organizer, exhibitor and youth. Messages are written when one role acts on another (design sent, approved, changes asked, steward dispatched) and each links to the screen it is about. Visitors have no inbox.
- **Mobile:** the role nav becomes a horizontal scroll strip under the header. Visitor and youth pages are designed phone-first; exhibitor is phone-first for onboarding and selling, and tablet/desktop for stall design; organizer is desktop-first.
- **Labels:** every seed or simulated figure carries a small "demo figures" or "simulated" stamp.
- **Language:** English is the default because judging is in English. Arabic is one tap away and fully right-to-left.

## 1. Visitor

**Nav:** Map · Stalls · Station to farm · My passport

| Page | Route | What it shows | Key actions |
|---|---|---|---|
| Live map (digital twin) | `/visit` | 3D grounds: zones coloured by crowding (simulated live), stalls as blocks, gates, prayer areas, toilets. Side panel lists zones with crowd level, queue minutes and "quietest now". | Tap a zone → zone card. Tap a stall → stall card → its page. "Route me" from a gate to a stall: a highlighted path plus walking minutes. Toggle 3D / plan view. Time scrubber (now / +1 h / evening peak). |
| Stall directory | `/visit/stalls` | Every exhibitor by zone and category, with crowding at their zone. | Filter by category; open the stall page. |
| Stall page | `/p/[slug]` | Already built: products, follow, stamp, reorder, adopt a palm, July rutab. | Order, follow, collect stamp. |
| Station to farm | `/go` | Already built. | Book a youth host. |
| My passport | `/visit/passport` | Stamps collected, farms followed, orders, pickups, next season reminders. | Open a followed farm; share. |

**Onboarding:** none needed to look around. The first action that needs identity (order, follow) asks only for a name, a phone number and self-reported origin (optional, "prefer not to say").

**In the background:** the simulator updates zone occupancy every 2 s. Queue minutes are estimated from crowding. Each stamp, follow and order writes a ledger row.

## 2. Exhibitor

**Nav:** Today · My plot · Stall design · Products · QR poster

| Page | Route | What it shows | Key actions |
|---|---|---|---|
| Today | `/producer` | Sales during the festival vs after, repeat buyers, followers, pickups. Plot status card: none, applied, changes asked, approved. Footfall at my zone (simulated). | Jump to the next step. |
| Onboarding | `/producer/onboard` | Already built, 4 steps (profile and registry, licence checklist, voice listing, publish). A 5th step, "Choose a plot", is added. | Finish setup. |
| My plot | `/producer/plot` | Plan of the grounds, filtered to the plots I can take. Each plot shows size, zone, fee, expected footfall (simulated) and constraints (max height, frontage, power). | Pick a plot → "Hold and design" (24 h hold). |
| Stall design | `/producer/stall` | 3D stall placed on the chosen plot with its neighbours. Template (tent / arish / canopy), width, depth and height (the controls stop at the plot's limits), colours, sign text in Arabic and English, counter, shade, lights. A live checklist of plot rules (fits footprint, under max height, sign present, fire extinguisher, shade for food). | Submit design to the organizer. See status and the organizer's notes. |
| Products | `/producer/products` | Products from voice onboarding; edit price, stock, restricted flag. | Edit, hide. |
| QR poster | `/producer/qr` | Already built. | Print. |

**Onboarding flow:** landing → "I sell at the festival" → voice listing (2 min) → publish page and QR → choose plot → design stall → submit → organizer approves → QR printed for the stall.

**In the background:** each design is validated against its plot's rules on every change. Submitting creates an Application (pending) for the organizer. Approval moves the plot to "taken" and puts the stall into the visitors' twin.

## 3. Youth

**Nav:** Shifts · Tours · Earnings · Profile

| Page | Route | What it shows | Key actions |
|---|---|---|---|
| Shifts | `/youth` (tab) | Open market shifts posted by the organizer: zone, role (crowd steward, stall helper, info desk, parking guide), hours, AED. My accepted shifts. | Take a shift, check in, check out (logs hours). |
| Tours | `/youth` (tab) | Already built: station-to-farm host requests. | Accept, check in, check out. |
| Earnings | `/youth` (header) | Hours and AED this season, by shift and by tour. | — |
| Join | `/youth/join` | Already built. Licensed guide vs host explained. | Sign up. |

**Rules shown in the product:** hosts are not licensed guides. Paid tour guiding needs a DCT licence (verify). Hosts do not drive visitors for pay (verify).

## 4. Organizer (admin)

**Nav:** Live ops · Layout · Applications · Staffing · Impact · Setup

**Onboarding (first run):** `/admin/setup`, four steps: (1) event name in English and Arabic, first and last night, gate hours; (2) grounds: capacity per zone, and fee and power for plots nobody has taken yet, on the plan view; (3) exhibitor rules: application deadline, what exhibitors must declare (licence, food permit, extinguisher), youth crew hourly rate; (4) review with a check (end after start, applications close before opening) and "Save and open bookings". Booked plots keep their terms. Live ops shows the event name, dates and hours with a link back to settings.

| Page | Route | What it shows | Key actions |
|---|---|---|---|
| Live ops | `/admin` | KPI strip: people on site, busiest zone, open alerts, stalls live, youth on shift. 3D twin with heat colours. Alert feed ("Dates souq at 92% of capacity, open overflow lane"). Zone table with occupancy, trend, queue and stewards on duty. | Acknowledge an alert. Send a steward (assign a free youth to the zone). Jump to a zone. |
| Layout | `/admin/layout` | Top-down plan editor: zones as coloured areas, plots as rectangles. Selecting a plot shows its size, fee, max height and status. | Add plot, move it (drag on the grid), resize it, set fee and max height, delete it. Each zone has a capacity. 3D preview. |
| Applications | `/admin/applications` | Queue of exhibitor stall designs: plot, 3D preview, the rules check, the exhibitor's licence checklist. | Approve, or ask for changes with a note. |
| Staffing | `/admin/staffing` | Shifts by zone and hour, filled vs open, cost. | Post a shift, cancel it. |
| Impact | `/impact` | The ledger, plus "The market itself": plots trading, plots in review, fees committed, youth shift hours and pay, alerts handled. Fees go to the organizer and are kept apart from producer income. | Export. |
| Setup | `/admin/setup` | The onboarding wizard above, reopenable at any time. | Edit and save. |

**In the background:** the simulator raises an alert when a zone passes 85% of capacity and clears it below 70%. Shift fills and check-outs write youth_hours rows to the ledger. Approvals change plot status, which the twin shows at once.

## Shared entities added
- **Zone** {id, name L, kind, rect x,y,w,d (metres), capacity, colour}
- **Plot** {id, zoneId, x, y, w, d, maxH, fee, power, status free|held|pending|approved, producerId?}
- **StallDesign** {template, w, d, h, color, sign L, counter, shade, lights}
- **Application** {id, producerId, plotId, design, status pending|approved|changes, note?, at}
- **Shift** {id, zoneId, role, start, end, rate, youthId?, status open|taken|in_progress|done}
- **Alert** {id, zoneId, level, text, at, ack}

## Simulation (honest fake)
`lib/sim.ts` is a deterministic crowd model: occupancy(zone, minute) = capacity × daily curve (peak 19:00–21:00 on festival nights) × zone weight × small noise. The noise is seeded so every visitor sees the same numbers at the same moment. Queue minutes = f(occupancy ratio). It is labelled "simulated" everywhere. In a real deployment it would be fed by gate counters or ticket scans, which is an integration we do not have.

## Visual language
- Same ledger-and-stamp identity: paper background, ink text, henna as the only accent, palm for confirmations.
- The twin uses muted earth tones. Crowding runs sand → ochre → henna, never a red-green traffic light.
- Plan views use hairline rules and mono figures; 3D uses flat shading, no glow and no gradients.
