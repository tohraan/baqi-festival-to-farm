# Overnight log (10–11 Dec 2026)

Spec: docs/product-design.md. Rules: docs/tatweer-guidelines.md.

## Checklist
- [x] Check-in 2 submitted (23:37)
- [x] Data layer: zones, plots, applications, shifts, alerts + lib/sim.ts
- [x] Shell: role dropdown "Viewing as", per-role nav
- [x] Visitor: /visit digital twin (3D + plan, crowding, route me), /visit/stalls, /visit/passport
- [x] Exhibitor: /producer/plot, stall design constrained to plot + submit, /producer/products
- [x] Organizer: /admin live ops, /admin/layout editor, /admin/applications, /admin/staffing
- [x] Youth: market shifts tab
- [x] docs/architecture.md
- [x] Mobile + Arabic pass, screenshots
- [x] README update

## Iterations

- 00:40 · dd34e50 · four roles built and verified in Chrome: exhibitor holds D-2-3 → designs (lights blocked, no power) → submits → organizer approves → stall shows on the visitor twin; route + queue work; live ops alert at 20:15 (food court 96%).
- 00:05 · fba6bf4 · drei Html labels → canvas sprites (fixed React unmount errors), aspect-aware twin camera for phones, seed versioning, bilingual footer. Mobile (390 px) and Arabic RTL checked on /visit, /admin, /producer/stall, /youth.
- 00:15 · cdb1c32 · /how journeys page (4 roles × steps × background jobs), onboarding → plot booking link, docs/proof.md (Milestone 3 test kit).

- 00:15 · d9dcfa9 → d035961 · backlog cleared: visitor "best time for this zone" curve (tap a bar to jump the sim), organizer /admin/setup wizard (event, grounds, exhibitor rules, review) wired to live ops and staffing rate, exhibitor home shows zone footfall peak and plot fee vs festival sales, Impact gets market-side metrics, focus rings + reduced motion + DPR 1.5 cap, fixed undefined `henna` classes (theme token is `saffron`). All checked in Chrome.

- 00:40 · mobile (390 px) + Arabic pass on /admin/setup, /producer, /visit, /impact. Fixed: active role tab now scrolls into view on phones (Setup was off-screen); nav has aria-current and a label. Fixed a real hydration error whenever the saved demo state differs from the server (e.g. Arabic): Suspense content streams in after the store loads, so `useStore()` now returns the server state while a component hydrates (useSyncExternalStore flag), then the live state. Console clean on /admin, /producer, /visit, /admin/setup in Arabic.
- 01:30 · no unchecked items left, so a health sweep: all 25 routes loaded on localhost at 390 px after the store change, no dev-overlay issues. Small fixes: QR poster title is a real h1; unknown guide shows a heading and a link back to /go. Next small items added below as unchecked.
- 02:35 · /visit?plot=CODE opens that stall with the route drawn (case-insensitive); Share button on the stall card (system share sheet on phones, copies the link elsewhere); /visit/stalls rows get an "On the map" link (row no longer one big link, so the two links don't nest). Checked in Chrome: D-1-2 and F-1-2 links open with routes, console clean.
- 03:45 · Inbox dropdown in the header for every role except visitor (unread badge, mark all read, each message links to the screen it is about). Messages are written next to the change: exhibitor sends a design → organizer; organizer approves (link opens the stall on the live map) or asks for changes (with the note) → exhibitor; Send a steward → that youth. Seeded: organizer starts with the pending Ghaf Tree Kitchen design. Checked the full loop in Chrome (send → approve → exhibitor inbox → /visit?plot=D-2-2), console clean; dropdown pinned to the screen edges on phones.
- 04:35 · CSV export (lib/csv.ts, UTF-8 with BOM so Excel shows Arabic): Layout → "Export CSV" (56 plots: zone, size, height, power, fee, status, exhibitor EN/AR, application status and note); Staffing → "Export CSV for payroll" (shift, zone, role, times, hours, rate, pay for finished shifts, youth, status). Verified the file contents in Chrome by intercepting the download, so nothing was saved to disk. All small items done.
- 05:25 · health check only (no items left): 27 production routes return 200; production console clean on /visit?plot=F-1-2, /admin, /producer/stall (fresh state).

## Next small items
- [x] Visitor: share a route link to a stall (deep link /visit?plot=D-1-2).
- [x] Exhibitor: in-app inbox when the organizer approves or asks for changes.
- [x] Organizer: export plot bookings and shift hours as CSV for the finance team.

## Backlog (done in the 00:15 iteration, kept for the record)
1. Organizer onboarding: /admin/setup wizard (event name and dates, grounds template, zone capacities) so the admin has a first-run flow.
2. Visitor "best time to come": per-zone crowd curve for the evening (from lib/sim) on /visit.
3. Exhibitor dashboard: my zone's footfall across the evening, and plot fee vs sales.
4. Impact page: add market-side metrics (plots filled, fees, youth shift hours, alerts handled).
5. Accessibility pass: focus rings, aria labels on canvas regions, reduced motion (pause walkers).
6. Lighthouse/perf: lazy-load the twin below the fold on mobile; cap DPR.
- 06:25 · health check only: deploy of 1991257 succeeded; 15 key production routes return 200.
- 07:25 · health check only: deploy of 02c347f succeeded; 15 key production routes return 200.
- 08:25 · health check only: 15 key production routes return 200.
- 09:25 · health check only: 15 key production routes return 200.
- 10:25 · health check only: 15 key production routes return 200.
- 11:25 · final health check: 15 key production routes return 200. Overnight loop ended.
