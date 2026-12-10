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
    { en: "The farm lists its produce by speaking Arabic into a phone. No forms.", ar: "تعرض المزرعة منتجاتها بالكلام بالعربية في الهاتف، بلا استمارات.", href: "/producer/onboard" },
    { en: "A printed code sits on the stall the family already booked through the festival app.", ar: "رمز مطبوع على الجناح الذي حجزته العائلة عبر تطبيق المهرجان.", href: "/producer/qr" },
    { en: "Visitors who scan it can order again in January, adopt a palm, or reserve July rutab.", ar: "من يمسحه يستطيع الطلب مجدداً في يناير، أو تبنّي نخلة، أو حجز رطب يوليو.", href: "/p/umm-saeed" },
    { en: "Young people from the region meet train passengers at Liwa station and walk them to the farm.", ar: "شباب المنطقة يستقبلون ركاب القطار في محطة ليوا ويرافقونهم إلى المزرعة.", href: "/go" },
    { en: "Every sale and paid hour is written to a ledger, so the region can see who gained.", ar: "كل بيع وكل ساعة مدفوعة تُسجَّل، لترى المنطقة من استفاد.", href: "/impact" },
  ];
  const personas: { id: Persona; href: string; name: string; role: string }[] = [
    { id: "producer", href: "/producer/onboard", name: t("Umm Saeed", "أم سعيد"), role: t("runs a date farm in Liwa", "تدير مزرعة تمور في ليوا") },
    { id: "visitor", href: "/p/umm-saeed", name: t("Noura", "نورة"), role: t("visits from Abu Dhabi", "تزور من أبوظبي") },
    { id: "youth", href: "/youth", name: t("Hamad", "حمد"), role: t("19, hosts visitors from Madinat Zayed", "١٩ عاماً، يستضيف الزوار من مدينة زايد") },
    { id: "organizer", href: "/impact", name: t("The region", "المنطقة"), role: t("reads the ledger", "تقرأ السجل") },
  ];
  return (
    <div className="space-y-20 pt-10">
      <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm text-saffron">{t("Al Dhafra · Liwa 2027 · 11 Dec to 2 Jan", "الظفرة · ليوا ٢٠٢٧ · ١١ ديسمبر إلى ٢ يناير")}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-[56px]">
            {t("Keep selling to festival visitors after they go home.", "استمر في البيع لزوار المهرجان بعد عودتهم إلى بيوتهم.")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
            {t("A stall at Liwa meets thousands of buyers in three weeks, then loses all of them. Baqi gives each family farm a page those buyers can come back to, and pays local young people to bring them to the farm.",
               "جناح في ليوا يلتقي آلاف المشترين في ثلاثة أسابيع ثم يفقدهم جميعاً. «باقي» يعطي كل مزرعة عائلية صفحة يعود إليها هؤلاء المشترون، ويدفع لشباب المنطقة ليرافقوهم إلى المزرعة.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/producer/onboard" className="btn">{t("Run the demo", "ابدأ العرض")}</Link>
            <Link href="/impact" className="btn-ghost">{t("Open the ledger", "افتح السجل")}</Link>
          </div>
        </div>
        <aside className="self-end">
          <div className="text-xs text-ink/50">{t("What we know, from public sources", "ما نعرفه من مصادر عامة")}</div>
          <ul className="mt-3">
            {CONTEXT.map((c) => (
              <li key={c.v} className="rule flex gap-4 py-3">
                <span className="num w-24 shrink-0 text-lg font-medium">{c.v}</span>
                <span className="text-sm leading-snug text-ink/75">{tr(c.l)}<span className="block text-[11px] text-ink/45">{c.src}</span></span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-2xl font-semibold">{t("How it works", "كيف يعمل")}</h2>
        <ol>
          {steps.map((st, i) => (
            <li key={i} className="rule">
              <Link href={st.href} className="group flex gap-5 py-4">
                <span className="num pt-0.5 text-sm text-saffron">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 leading-relaxed group-hover:text-saffron">{tr(st)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-2xl font-semibold">{t("Who gains", "من يستفيد")}</h2>
          <p className="mt-2 text-sm text-ink/60">{t("One simulated season, six farms, three hosts.", "موسم محاكى: ست مزارع وثلاثة مضيفين.")}</p>
          <div className="mt-3"><Seed /></div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          <Kpi accent v={aed(m.kept)} l={t("stayed in Al Dhafra", "بقيت في الظفرة")} />
          <Kpi v={aed(m.retained)} l={t("sold after the festival closed", "بيعت بعد إغلاق المهرجان")} />
          <Kpi v={String(m.repeatBuyers)} l={t("buyers who came back", "مشترون عادوا")} />
          <Kpi v={`${m.youthHours} h`} l={t("paid work for local youth", "عمل مدفوع لشباب المنطقة")} />
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-2xl font-semibold">{t("See it as", "شاهده بعين")}</h2>
        <ul>
          {personas.map((p) => (
            <li key={p.id} className="rule">
              <Link href={p.href} onClick={() => set({ persona: p.id })} className="group flex items-baseline justify-between gap-4 py-4">
                <span><span className="font-semibold group-hover:text-saffron">{p.name}</span> <span className="text-ink/60">{p.role}</span></span>
                <span className="text-sm text-ink/40 group-hover:text-saffron">{t("Open", "افتح")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
