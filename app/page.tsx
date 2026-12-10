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
    { en: "It picks a plot on the market plan and designs its stall in 3D, inside the plot's size and height limit. The organizer approves it.", ar: "تختار قطعة على مخطط السوق وتصمم جناحها ثلاثي الأبعاد ضمن مقاس القطعة وحد ارتفاعها، ويعتمده المنظّم.", href: "/producer/plot" },
    { en: "Visitors see a live map of the market: which zones are quiet, how long the queues are, the way to a stall.", ar: "يرى الزوار خريطة حية للسوق: أي المناطق هادئة، وكم مدة الانتظار، والطريق إلى الجناح.", href: "/visit" },
    { en: "A printed code on the stall lets them order again in January, adopt a palm, or reserve July rutab.", ar: "رمز مطبوع على الجناح يتيح لهم الطلب مجدداً في يناير، أو تبنّي نخلة، أو حجز رطب يوليو.", href: "/p/umm-saeed" },
    { en: "Young people from the region take paid shifts at the market and meet train passengers at Liwa station.", ar: "يأخذ شباب المنطقة مناوبات مدفوعة في السوق ويستقبلون ركاب القطار في محطة ليوا.", href: "/youth" },
    { en: "Every sale and paid hour is written to a ledger, so the region can see who gained.", ar: "كل بيع وكل ساعة مدفوعة تُسجَّل، لترى المنطقة من استفاد.", href: "/impact" },
  ];
  const roles: { id: Persona; href: string; who: string; en: string; ar: string; pages: string }[] = [
    { id: "visitor", href: "/visit", who: t("Noura, visiting from Abu Dhabi", "نورة، تزور من أبوظبي"), en: "Visitor", ar: "الزائر", pages: t("Live map · stalls · train to farm · passport", "الخريطة الحية · الأجنحة · من القطار · الجواز") },
    { id: "producer", href: "/producer", who: t("Umm Saeed, date farm in Liwa", "أم سعيد، مزرعة تمور في ليوا"), en: "Exhibitor", ar: "العارض", pages: t("Plot · stall design · products · QR · sales", "القطعة · تصميم الجناح · المنتجات · QR · المبيعات") },
    { id: "youth", href: "/youth", who: t("Hamad, 19, Madinat Zayed", "حمد، ١٩، مدينة زايد"), en: "Youth crew", ar: "الشباب", pages: t("Market shifts · station hosting · earnings", "مناوبات السوق · الاستقبال · الدخل") },
    { id: "organizer", href: "/admin", who: t("The market's operations team", "فريق تشغيل السوق"), en: "Organizer", ar: "المنظّم", pages: t("Live ops · layout · approvals · staffing · impact", "التشغيل · المخطط · الموافقات · التوظيف · الأثر") },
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
            {t("Markets and events are where Al Dhafra families earn most of their year. Baqi helps run the market while it is open, with a live map of the grounds, plots and stalls, and paid youth shifts. Then it keeps the stall selling after the festival closes.",
               "الأسواق والفعاليات مصدر معظم دخل أسر الظفرة في العام. «باقي» يساعد في تشغيل السوق وهو مفتوح، بخريطة حية للأرض والقطع والأجنحة ومناوبات مدفوعة للشباب، ثم يُبقي الجناح يبيع بعد إغلاق المهرجان.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/visit" onClick={() => set({ persona: "visitor" })} className="btn">{t("Open the live map", "افتح الخريطة الحية")}</Link>
            <Link href="/producer/plot" onClick={() => set({ persona: "producer" })} className="btn-ghost">{t("Book a plot as a farm", "احجز قطعة كمزرعة")}</Link>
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

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">{t("Four people, one market", "أربعة أشخاص، سوق واحد")}</h2>
          <p className="text-sm text-ink/55">{t("Switch any time from “Viewing as” in the header.", "بدّل في أي وقت من «تعرض بصفتك» في الأعلى.")} <Link href="/how" className="text-saffron underline">{t("See all four journeys", "شاهد الرحلات الأربع")}</Link></p>
        </div>
        <div className="mt-5 grid gap-px overflow-hidden rounded-md border border-dune bg-dune sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <Link key={r.id} href={r.href} onClick={() => set({ persona: r.id })} className="group flex flex-col bg-sand p-5 hover:bg-white">
              <span className="text-sm text-saffron">{t(r.en, r.ar)}</span>
              <span className="mt-1 font-semibold">{r.who}</span>
              <span className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{r.pages}</span>
              <span className="mt-4 text-sm font-semibold group-hover:text-saffron">{t("Open →", "افتح ←")}</span>
            </Link>
          ))}
        </div>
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

    </div>
  );
}
