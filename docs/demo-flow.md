# 5-minute demo script

**All people are fictional. All numbers marked (illus.) are illustrative seed data, not measurements.** Official context figures carry their source.

Cast:
- **Umm Saeed's family farm, Liwa Oasis (fictional):** a three-generation date farm, ~600 palms (illus.), mostly Dabbas plus Khalas and Fard (variety mix per research B1). Umm Saeed speaks Arabic and uses WhatsApp.
- **Noura (fictional):** an Abu Dhabi resident visiting Liwa 2027.
- **Hamad, 19, Madinat Zayed (fictional):** a youth host who is not DCT-licensed, so he shows as "host", not "guide".

The demo clock in the header moves time: **Festival → +30 days → July**.

| Time | Screen | Say / do |
|---|---|---|
| 0:00 | `/` | "Liwa 2026 drew 700,000+ visits in 23 days (Abu Dhabi Media Office). When the festival closes, the buyer–farmer link closes with it. Baqi keeps it." Show who-gains cards. |
| 0:20 | `/producer/onboard` (AR) | **Before the festival.** As Umm Saeed: step 1 profile + registry (600 palms, Dabbas/Khalas/Fard). Step 2 checklist: trade licence yes, home-food no → the luqaimat item gets flagged "pickup only / needs review". Step 3: hold the mic, say "دباس، الكيلو بثلاثين… خلاص بخمسة وأربعين" → 2 draft cards. Confirm. Publish. *About 90 seconds on screen.* |
| 1:10 | `/producer/qr` | "She prints this for the stall she already got through the **official festival app**; we don't touch that." |
| 1:20 | `/p/umm-saeed` (EN, phone frame) | **Liwa 2027, 14 Dec.** As Noura: scan the QR → story page → buy 2 kg Khalas at the stall, **Follow**, **Collect stamp**, origin "UAE resident". |
| 1:50 | Clock → **+30 days** · `/producer` → `/p/umm-saeed/order` | **Mid-January, Noura is back in Abu Dhabi.** Umm Saeed taps "New box ready" (WhatsApp preview). Noura reorders a 3 kg Dabbas box (pickup at partner point) and then **adopts a palm** (price set by producer, AED 350 illus.). |
| 2:30 | `/producer` | Before/after card (illus.): **Festival only: AED 14,200 · 0 buyer contacts.** **Festival + 30 days + adoptions: AED 36,850** (14,200 festival + 4,800 reorders from 41 repeat buyers + 17,850 from 51 palms × 350) **· 186 followers.** |
| 2:50 | Clock → **July** · `/p/umm-saeed/rutab` | **Liwa Date Festival week (2027 dates unverified).** "Rutab doesn't ship well, so it's pre-ordered for farm pickup." Noura pre-orders 2 kg rutab with the Sat 9:00 pickup slot. Upsell: "Coming by train?" |
| 3:20 | `/go` → `/go/guide/hamad` | Noura picks **Liwa station**, arrival 8:20 (she enters it; no timetable integration). Hosts listed with licence badges. She books Hamad: station welcome + farm visit, 2.5 h, AED 180 (illus.). Note: "Transport by licensed taxi or your hire car." |
| 3:50 | `/youth` (persona Hamad) | Request appears → **Accept** → (skip) **Check in / check out** → 2.5 h logged, AED 180 earned, "First farm visit" badge. Season so far: 46 h, AED 2,100 (illus.). |
| 4:15 | `/impact` | Live events from this demo glow at the top. **Who gains:** Umm Saeed (AED kept after the festival, repeat buyers, pickups), Hamad (hours, earnings), the region ("Kept in Al Dhafra" = producer revenue + local youth earnings). Open the definitions panel: "every number is computed from our own records; the seed badge marks simulated rows." |
| 4:45 | `/organizer/registry` (or a slide if cut) | "We also fill a data gap: there's no published count of family producers or palms. Every onboarding adds one, with consent." |
| 5:00 | n/a | "Pilot ask: QR posters on 30 Liwa 2027 stalls, measure M2 and M3 by the Date Festival." |

P0 pages hit in order: `/` → `/producer/onboard` → `/producer/qr` → `/p/:slug` → `/producer` → `/p/:slug/order` → `/p/:slug/adopt` → `/p/:slug/rutab` → `/go` → `/go/guide/:id` → `/youth` → `/impact`. (`/youth/join` is shown pre-filled for Hamad if time allows; otherwise it is mentioned.)

Backup: record a 5-min screen capture the night before; if WebGL or the mic fails live, switch to the text fallback and the sample clip.
