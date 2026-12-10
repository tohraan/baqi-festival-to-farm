"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { PageTitle } from "@/components/ui";

type Step = { en: string; ar: string; href?: string };
const LANES: { role: [string, string]; who: [string, string]; first: [string, string]; steps: Step[]; bg: Step[] }[] = [
  {
    role: ["Exhibitor", "العارض"], who: ["Umm Saeed, date farm, Liwa Oasis", "أم سعيد، مزرعة تمور، واحة ليوا"],
    first: ["Sign-up is speaking: name, village, then products and prices, in Arabic.", "التسجيل بالكلام: الاسم والقرية ثم المنتجات والأسعار بالعربية."],
    steps: [
      { en: "Speak products → drafts", ar: "انطق المنتجات ← مسودات", href: "/producer/onboard" },
      { en: "Licence checklist", ar: "قائمة التراخيص", href: "/producer/onboard" },
      { en: "Pick a plot", ar: "اختر قطعة", href: "/producer/plot" },
      { en: "Design the stall in 3D", ar: "صمّم الجناح ثلاثياً", href: "/producer/stall" },
      { en: "Send for approval", ar: "أرسل للاعتماد", href: "/producer/stall" },
      { en: "Print the QR", ar: "اطبع رمز QR", href: "/producer/qr" },
      { en: "Sell after the festival", ar: "بِع بعد المهرجان", href: "/producer" },
    ],
    bg: [
      { en: "Transcript parsed to products; restricted foods held back", ar: "تحليل النص إلى منتجات؛ حجب الأغذية المقيدة" },
      { en: "Design checked against plot rules on every change", ar: "فحص التصميم مقابل قواعد القطعة مع كل تغيير" },
    ],
  },
  {
    role: ["Organizer", "المنظّم"], who: ["Market operations team", "فريق تشغيل السوق"],
    first: ["Set capacities and plots once; then run the evening from one screen.", "حدّد السعات والقطع مرة واحدة، ثم أدر الأمسية من شاشة واحدة."],
    steps: [
      { en: "Set up the event: dates, capacity, fees", ar: "جهّز الفعالية: التواريخ والسعة والرسوم", href: "/admin/setup" },
      { en: "Lay out zones and plots", ar: "خطّط المناطق والقطع", href: "/admin/layout" },
      { en: "Review stall designs", ar: "راجع تصاميم الأجنحة", href: "/admin/applications" },
      { en: "Post youth shifts", ar: "انشر مناوبات الشباب", href: "/admin/staffing" },
      { en: "Watch crowding, act on alerts", ar: "راقب الازدحام وتصرّف", href: "/admin" },
      { en: "Report impact", ar: "اعرض الأثر", href: "/impact" },
    ],
    bg: [
      { en: "Alert when a zone passes 85% of capacity, cleared under 70%", ar: "تنبيه عند تجاوز ٨٥٪ من السعة، يُلغى تحت ٧٠٪" },
      { en: "Approval puts the stall on the visitor map at once", ar: "الاعتماد يضع الجناح على خريطة الزوار فوراً" },
    ],
  },
  {
    role: ["Youth crew", "الشباب"], who: ["Hamad, 19, Madinat Zayed", "حمد، ١٩، مدينة زايد"],
    first: ["Join with town, languages and whether you hold a guide licence.", "انضم بالمدينة واللغات وهل لديك رخصة مرشد."],
    steps: [
      { en: "Join", ar: "انضم", href: "/youth/join" },
      { en: "Take a market shift", ar: "خذ مناوبة", href: "/youth" },
      { en: "Check in, check out", ar: "سجّل حضورك وانصرافك", href: "/youth" },
      { en: "Host train visitors to a farm", ar: "استقبل زوار القطار إلى مزرعة", href: "/go" },
    ],
    bg: [
      { en: "Check-out writes paid hours to the ledger", ar: "الانصراف يسجل الساعات المدفوعة في السجل" },
      { en: "Hosts are not guides: paid guiding needs a licence (verify)", ar: "المضيف ليس مرشداً: الإرشاد المدفوع يحتاج رخصة (للتحقق)" },
    ],
  },
  {
    role: ["Visitor", "الزائر"], who: ["Noura, from Abu Dhabi", "نورة، من أبوظبي"],
    first: ["No sign-up to look around. A name and phone only when ordering.", "لا تسجيل للتصفح. الاسم والهاتف فقط عند الطلب."],
    steps: [
      { en: "Open the live map", ar: "افتح الخريطة الحية", href: "/visit" },
      { en: "Find a stall, route me", ar: "ابحث عن جناح، خذني إليه", href: "/visit" },
      { en: "Scan the QR, follow", ar: "امسح الرمز وتابِع", href: "/p/umm-saeed" },
      { en: "Order again in January", ar: "اطلب مجدداً في يناير", href: "/p/umm-saeed/order" },
      { en: "Reserve July rutab", ar: "احجز رطب يوليو", href: "/p/umm-saeed/rutab" },
    ],
    bg: [
      { en: "Crowd model updates every 2 s (simulated)", ar: "نموذج الحشود يتحدث كل ثانيتين (محاكاة)" },
      { en: "Each order, follow and stamp is a ledger row", ar: "كل طلب ومتابعة وختم سطر في السجل" },
    ],
  },
];

export default function How() {
  const { t } = useStore();
  return (
    <div className="pb-12">
      <PageTitle kicker={t("How Baqi works", "كيف يعمل باقي")} title={t("Four journeys through one market", "أربع رحلات في سوق واحد")}
        sub={t("What each person does, in order, and what the system does for them in the background. Every step links to the working screen.", "ما يفعله كل شخص بالترتيب، وما يفعله النظام في الخلفية. كل خطوة ترتبط بالشاشة العاملة.")} />
      <div className="space-y-10">
        {LANES.map((l) => (
          <section key={l.role[0]} className="grid gap-4 border-t-2 border-ink pt-4 lg:grid-cols-[220px_1fr]">
            <div>
              <div className="text-sm text-saffron">{t(...l.role)}</div>
              <div className="font-semibold">{t(...l.who)}</div>
              <p className="mt-2 text-sm text-ink/60">{t(...l.first)}</p>
            </div>
            <div>
              <ol className="flex flex-wrap items-stretch gap-2">
                {l.steps.map((st, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Link href={st.href ?? "#"} className="block rounded-md border border-dune bg-white px-3 py-2 text-sm hover:border-ink">
                      <span className="num me-1.5 text-xs text-saffron">{i + 1}</span>{t(st.en, st.ar)}
                    </Link>
                    {i < l.steps.length - 1 && <span className="text-ink/30">{t("→", "←")}</span>}
                  </li>
                ))}
              </ol>
              <ul className="mt-3 space-y-1 text-xs text-ink/60">
                {l.bg.map((b, i) => <li key={i}><span className="chip me-2">{t("background", "في الخلفية")}</span>{t(b.en, b.ar)}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-ink/60">{t("Where the roles meet: an exhibitor's approved stall appears on the visitor map; a crowd alert becomes a youth shift; every sale and paid hour lands in the impact ledger.", "أين تلتقي الأدوار: جناح العارض المعتمد يظهر على خريطة الزوار؛ تنبيه الازدحام يصبح مناوبة للشباب؛ كل بيع وساعة مدفوعة تصل إلى سجل الأثر.")} <Link className="text-saffron underline" href="/impact">{t("Open the ledger", "افتح السجل")}</Link></p>
    </div>
  );
}
