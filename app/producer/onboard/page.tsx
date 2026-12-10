"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { DEMO_PRODUCER } from "@/lib/seed";
import { SAMPLE_TRANSCRIPT, type Draft } from "@/lib/parseListing";
import { PageTitle } from "@/components/ui";
import type { Registry } from "@/lib/types";

type YN = "yes" | "no" | "unsure";
const VARIETIES = ["Dabbas", "Khalas", "Fard", "Khenaizi", "Buma'an", "Shishi"];

export default function Onboard() {
  const { s, set, t, tr, log } = useStore();
  const p = s.producers.find((x) => x.id === DEMO_PRODUCER)!;
  const [step, setStep] = useState(0);
  const [name, setName] = useState(p.name.ar);
  const [wa, setWa] = useState("+971 50 000 0001");
  const [reg, setReg] = useState<Registry>(s.registry[DEMO_PRODUCER] ?? { palms: 600, varieties: ["Dabbas", "Khalas", "Fard"], family: 7, licence: "yes", farmReg: "yes", homeFood: "no" });
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(false);
  const [micErr, setMicErr] = useState("");
  const recRef = useRef<{ stop: () => void } | null>(null);
  const steps = [t("Profile", "الملف"), t("Licences", "التراخيص"), t("Speak", "تكلّم"), t("Publish", "انشر")];

  function startMic() {
    setMicErr("");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const W = window as any;
    const SR = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!SR) { setMicErr(t("Voice not supported in this browser. Use the sample or type.", "المتصفح لا يدعم الصوت. استخدم المثال أو اكتب.")); return; }
    const rec = new SR();
    rec.lang = "ar-AE"; rec.interimResults = true; rec.continuous = true;
    rec.onresult = (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) =>
      setTranscript(Array.from(e.results).map((r) => r[0].transcript).join(" "));
    rec.onerror = () => { setMicErr(t("Mic unavailable. Use the sample or type.", "الميكروفون غير متاح. استخدم المثال أو اكتب.")); setListening(false); };
    rec.onend = () => setListening(false);
    rec.start(); recRef.current = rec; setListening(true);
  }
  function stopMic() { recRef.current?.stop(); setListening(false); }

  async function draft(text: string) {
    setLoading(true);
    const r = await fetch("/api/listing-draft", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ transcript: text }) });
    const j = await r.json();
    setDrafts((j.drafts ?? []).map((d: Draft) => ({ ...d, restricted: d.restricted && reg.homeFood !== "yes" })));
    setLoading(false);
  }

  function publish() {
    const newProducts = drafts.filter((d) => d.price).map((d, i) => ({
      id: `v-${Date.now()}-${i}`, producerId: DEMO_PRODUCER, name: d.name, unit: d.unit, price: d.price!, emoji: d.emoji,
      kind: d.key === "rutab" ? ("rutab" as const) : ("product" as const), restricted: d.restricted, aiDraft: true,
    }));
    set((prev) => ({
      registry: { ...prev.registry, [DEMO_PRODUCER]: reg },
      producers: prev.producers.map((x) => (x.id === DEMO_PRODUCER ? { ...x, name: { ...x.name, ar: name || x.name.ar } } : x)),
      products: [...prev.products.filter((x) => !(x.producerId === DEMO_PRODUCER && newProducts.some((n) => n.name.en === x.name.en))), ...newProducts],
    }));
    log({ type: "follow", amount: 0, count: 0, producerId: DEMO_PRODUCER, label: "registry" }, t("Published. Your page and stall code are ready.", "تم النشر! صفحتك ورمزك جاهزان."));
    setStep(3);
  }

  const yn = (k: "licence" | "farmReg" | "homeFood", label: string) => (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-date/10 py-3">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex gap-1">
        {(["yes", "no", "unsure"] as YN[]).map((v) => (
          <button key={v} onClick={() => setReg({ ...reg, [k]: v })}
            className={`rounded-md px-3 py-1 text-xs font-semibold ring-1 ring-date/20 ${reg[k] === v ? "bg-palm text-white" : ""}`}>
            {v === "yes" ? t("Yes", "نعم") : v === "no" ? t("No", "لا") : t("Not sure", "لست متأكداً")}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-2xl">
      <PageTitle kicker={t("Producer · before the festival", "المنتج · قبل المهرجان")} title={t("Put your farm online", "ضع مزرعتك على الإنترنت")}
        sub={t("Arabic first. Speak instead of typing. Your stall itself still comes from the official festival app.", "العربية أولاً. تكلّم بدل الكتابة. الجناح نفسه يبقى عبر تطبيق المهرجان الرسمي.")} />
      <ol className="mb-6 grid grid-cols-4 gap-2">
        {steps.map((x, i) => (
          <li key={x} className={`rounded-md px-2 py-1.5 text-center text-xs font-semibold ${i <= step ? "bg-date text-sand" : "bg-dune/60 text-date/60"}`}>{i + 1}. {x}</li>
        ))}
      </ol>

      {step === 0 && (
        <div className="card pop space-y-4">
          <label className="block text-sm font-medium">{t("Farm or business name", "اسم المزرعة أو المشروع")}<input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="block text-sm font-medium">WhatsApp<input className="input mt-1" dir="ltr" value={wa} onChange={(e) => setWa(e.target.value)} /></label>
          <div className="rounded-md bg-sand p-4">
            <div className="text-sm font-semibold text-palm">{t("For the regional producer register (optional)", "لسجل منتجي المنطقة (اختياري)")}</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className="text-sm">{t("Palms", "عدد النخيل")}<input type="number" className="input mt-1" value={reg.palms ?? ""} onChange={(e) => setReg({ ...reg, palms: Number(e.target.value) })} /></label>
              <label className="text-sm">{t("Family members involved", "أفراد العائلة العاملون")}<input type="number" className="input mt-1" value={reg.family ?? ""} onChange={(e) => setReg({ ...reg, family: Number(e.target.value) })} /></label>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {VARIETIES.map((v) => (
                <button key={v} onClick={() => setReg({ ...reg, varieties: reg.varieties.includes(v) ? reg.varieties.filter((x) => x !== v) : [...reg.varieties, v] })}
                  className={`rounded-md px-3 py-1 text-xs font-semibold ring-1 ring-palm/30 ${reg.varieties.includes(v) ? "bg-palm text-white" : ""}`}>{v}</button>
              ))}
            </div>
          </div>
          <button className="btn w-full" onClick={() => setStep(1)}>{t("Next", "التالي")}</button>
        </div>
      )}

      {step === 1 && (
        <div className="card pop">
          <div className="text-sm text-date/70">{t("Self-declared. Not checked against TAMM or ADAFSA in this demo.", "إقرار ذاتي. لا يتم التحقق عبر تم أو جهاز أبوظبي للزراعة في هذا العرض.")}</div>
          {yn("licence", t("Trade licence (e.g. productive-family activity)", "رخصة تجارية (مثل نشاط الأسر المنتجة)"))}
          {yn("farmReg", t("Farm registered with ADAFSA", "المزرعة مسجلة لدى جهاز أبوظبي للزراعة والسلامة الغذائية"))}
          {yn("homeFood", t("Approved to sell home-processed food", "معتمد لبيع أغذية مصنّعة منزلياً"))}
          {reg.homeFood !== "yes" && (
            <div className="mt-4 rounded-md bg-saffron/15 p-3 text-sm text-date">
              {t("Processed foods (dibs, luqaimat) will stay 'pending review' and won't be orderable until an organizer checks them. Whole dates and rutab for farm pickup are fine. (Rule to verify.)",
                     "الأغذية المصنّعة (الدبس، اللقيمات) ستبقى «قيد المراجعة» ولن تُطلب حتى يراجعها المنظِّم. التمور الكاملة والرطب للاستلام من المزرعة مسموحة. (القاعدة للتحقق)")}
            </div>
          )}
          <div className="mt-5 flex gap-2"><button className="btn-ghost" onClick={() => setStep(0)}>{t("Back", "رجوع")}</button><button className="btn flex-1" onClick={() => setStep(2)}>{t("Next", "التالي")}</button></div>
        </div>
      )}

      {step === 2 && (
        <div className="card pop space-y-4">
          <div className="flex flex-col items-center gap-3 py-4">
            <button onClick={listening ? stopMic : startMic}
              className={`grid h-28 w-28 place-items-center rounded-md text-5xl text-white  ${listening ? "pulse bg-clay" : "bg-date"}`}></button>
            <div className="text-sm font-medium">{listening ? t("Listening… tap to stop", "أستمع… اضغط للإيقاف") : t("Tap and say what you sell and the price", "اضغط وقل ماذا تبيع وبكم")}</div>
            <button className="text-xs font-semibold text-palm underline" onClick={() => { setTranscript(SAMPLE_TRANSCRIPT); draft(SAMPLE_TRANSCRIPT); }}>
              {t("Play a sample recording (Arabic)", "استخدم التسجيل النموذجي")}
            </button>
            {micErr && <div className="text-xs text-clay">{micErr}</div>}
          </div>
          <textarea className="input min-h-20" dir="rtl" placeholder="مثال: دباس الكيلو بثلاثين، خلاص بخمسة وأربعين" value={transcript} onChange={(e) => setTranscript(e.target.value)} />
          <button className="btn w-full" disabled={!transcript || loading} onClick={() => draft(transcript)}>{loading ? "…" : t("Turn this into listings", "حوّل الكلام إلى منتجات")}</button>
          {drafts.length > 0 && (
            <div className="space-y-2">
              <div className="seed">{t("Draft from your voice. Check the prices.", "مسودة من كلامك. راجع الأسعار.")}</div>
              {drafts.map((d, i) => (
                <div key={d.key} className="pop flex items-center gap-3 rounded-md bg-sand p-3" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex-1">
                    <div className="font-semibold">{tr(d.name)}</div>
                    <div className="text-xs text-date/60">{tr(d.unit)} {d.restricted && <span className="ms-1 font-semibold text-clay">· {t("pending review", "قيد المراجعة")}</span>}</div>
                  </div>
                  <div className="flex items-center gap-1"><span className="text-xs">AED</span>
                    <input className="w-16 rounded-xl border border-date/15 bg-white px-2 py-1 text-center" type="number" value={d.price ?? ""}
                      onChange={(e) => setDrafts(drafts.map((x, j) => (j === i ? { ...x, price: Number(e.target.value) } : x)))} />
                  </div>
                </div>
              ))}
              <button className="btn w-full !bg-palm" onClick={publish}>{t("Publish", "انشر")}</button>
            </div>
          )}
          {!loading && drafts.length === 0 && transcript && <div className="text-xs text-date/60">{t("Tip: name the product then the price, e.g. 'Dabbas, 30'.", "نصيحة: اذكر المنتج ثم السعر، مثل «دباس بثلاثين».")}</div>}
        </div>
      )}

      {step === 3 && (
        <div className="card pop text-center">
          <h2 className="mt-2 text-2xl font-semibold text-date">{t("Your page is live", "صفحتك منشورة")}</h2>
          <p className="mt-1 text-date/70">{t("Print the QR for your festival stall. Buyers who scan it can order again after they leave.", "اطبع الرمز لجناحك. من يمسحه يستطيع الطلب مرة أخرى بعد المغادرة.")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link className="btn" href="/producer/plot">{t("Next: choose your festival plot", "التالي: اختر قطعتك في المهرجان")}</Link>
            <Link className="btn-ghost" href="/producer/qr">{t("Print the stall code", "اطبع رمز الجناح")}</Link>
            <Link className="btn-ghost" href="/p/umm-saeed">{t("View my page", "اعرض صفحتي")}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
