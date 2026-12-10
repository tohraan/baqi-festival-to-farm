"use client";
import Link from "next/link";
import { useStore, type Persona } from "@/lib/store";
import { summarize, aed } from "@/lib/impact";
import { CONTEXT } from "@/lib/seed";
import { Kpi, Seed } from "@/components/ui";

export default function Home() {
  const { s, set, t, tr } = useStore();
  const m = summarize(s.ledger);
  const steps = [
    { n: "01", en: "Speak to list", ar: "تكلّم لتعرض", d: { en: "Producer lists products by voice in Arabic, in under 2 minutes.", ar: "المنتج يعرض منتجاته بصوته بالعربي في أقل من دقيقتين." }, href: "/producer/onboard" },
    { n: "02", en: "QR at the stall", ar: "رمز QR في الجناح", d: { en: "The stall from the official festival app gets a QR that keeps the buyer.", ar: "الجناح المعتمد من تطبيق المهرجان يحصل على رمز يحفظ الزبون." }, href: "/producer/qr" },
    { n: "03", en: "Sell after they leave", ar: "بيع بعد المغادرة", d: { en: "Reorders, boxes, adopt-a-palm, rutab pre-orders with farm pickup.", ar: "إعادة طلب وصناديق وتبنّي نخلة وحجز رطب مع استلام من المزرعة." }, href: "/p/umm-saeed" },
    { n: "04", en: "Youth host the last mile", ar: "الشباب يستضيفون", d: { en: "Local youth meet train visitors at Liwa station and take them to farms.", ar: "شباب المنطقة يستقبلون زوار القطار في محطة ليوا ويرافقونهم إلى المزارع." }, href: "/go" },
    { n: "05", en: "Proof of who gained", ar: "إثبات من استفاد", d: { en: "Every dirham and hour, computed from the platform's own records.", ar: "كل درهم وساعة محسوبة من سجلات المنصة نفسها." }, href: "/impact" },
  ];
  const personas: { id: Persona; href: string; emoji: string; name: string; role: string }[] = [
    { id: "producer", href: "/producer/onboard", emoji: "🌴", name: t("Umm Saeed", "أم سعيد"), role: t("Date farmer, Liwa (fictional)", "مزارعة تمور، ليوا (خيالية)") },
    { id: "visitor", href: "/p/umm-saeed", emoji: "🧳", name: t("Noura", "نورة"), role: t("Visitor from Abu Dhabi (fictional)", "زائرة من أبوظبي (خيالية)") },
    { id: "youth", href: "/youth", emoji: "🧭", name: t("Hamad, 19", "حمد، ١٩"), role: t("Youth host, Madinat Zayed (fictional)", "مضيف شاب، مدينة زايد (خيالي)") },
    { id: "organizer", href: "/impact", emoji: "📊", name: t("Organizer", "المنظِّم"), role: t("Region impact view", "أثر المنطقة") },
  ];
  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-date px-6 py-12 text-sand sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -end-20 -top-24 h-80 w-80 rounded-full bg-saffron/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -start-10 h-72 w-[40rem] rounded-[50%] bg-dune/20 blur-2xl" />
        <div className="relative max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[.25em] text-saffron">{t("Tatweer · Community track · Al Dhafra", "تطوير · مسار المجتمع · الظفرة")}</div>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {t("The festival ends.", "ينتهي المهرجان.")}<br />
            <span className="text-saffron">{t("The farm keeps selling.", "وتستمر المزرعة في البيع.")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-sand/80">
            {t("Baqi turns a Liwa stall visit into a year-round relationship: reorders, palm adoption, July rutab pick-ups, and paid work for local youth.",
               "«باقي» يحوّل زيارة جناح في ليوا إلى علاقة طوال السنة: إعادة الطلب، وتبنّي النخيل، واستلام الرطب في يوليو، وعمل مدفوع لشباب المنطقة.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/producer/onboard" className="btn !bg-saffron hover:!bg-white hover:!text-date">{t("Start the demo →", "ابدأ العرض ←")}</Link>
            <Link href="/impact" className="btn-ghost !text-sand !ring-sand/30">{t("See the impact", "شاهد الأثر")}</Link>
          </div>
        </div>
        <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
          {CONTEXT.map((c) => (
            <div key={c.v} className="rounded-2xl bg-white/5 p-4 ring-1 ring-sand/10">
              <div className="display text-2xl font-semibold text-saffron">{c.v}</div>
              <div className="text-sm text-sand/80">{tr(c.l)}</div>
              <div className="mt-1 text-[10px] uppercase tracking-wider text-sand/40">{t("Source", "المصدر")}: {c.src}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-date">{t("One chain, five steps", "سلسلة واحدة، خمس خطوات")}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {steps.map((st) => (
            <Link key={st.n} href={st.href} className="card group transition hover:-translate-y-1">
              <div className="display text-3xl font-semibold text-saffron">{st.n}</div>
              <div className="mt-2 font-semibold text-date">{t(st.en, st.ar)}</div>
              <p className="mt-1 text-sm text-date/70">{tr(st.d)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold text-date">{t("Who gains", "من يستفيد")}</h2>
          <Seed />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi accent v={aed(m.kept)} l={t("kept in Al Dhafra (producers + youth)", "بقيت في الظفرة (منتجون + شباب)")} />
          <Kpi v={aed(m.retained)} l={t("producer sales after the festival ended", "مبيعات المنتجين بعد انتهاء المهرجان")} />
          <Kpi v={String(m.repeatBuyers)} l={t("repeat buyers", "مشترون عائدون")} />
          <Kpi v={`${m.youthHours} h`} l={t("paid youth hours", "ساعات عمل مدفوعة للشباب")} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-date">{t("Enter as", "ادخل بصفة")}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <Link key={p.id} href={p.href} onClick={() => set({ persona: p.id })} className="card flex items-center gap-4 transition hover:ring-saffron">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-dune text-3xl">{p.emoji}</span>
              <span>
                <span className="block font-semibold text-date">{p.name}</span>
                <span className="block text-sm text-date/60">{p.role}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
