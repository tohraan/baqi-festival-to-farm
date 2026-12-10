"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { msg, useStore } from "@/lib/store";
import { checkDesign } from "@/lib/venue";
import { PageTitle } from "@/components/ui";

const StallPreview = dynamic(() => import("@/components/StallPreview"), { ssr: false, loading: () => <div className="grid h-[360px] place-items-center rounded-md border border-dune text-sm text-ink/50">Loading…</div> });

const STATUS: Record<string, [string, string]> = { pending: ["Waiting for review", "بانتظار المراجعة"], approved: ["Approved", "معتمد"], changes: ["Changes asked", "طُلبت تعديلات"] };

export default function Applications() {
  const { s, set, t, tr } = useStore();
  const [sel, setSel] = useState<string | null>(s.applications.find((a) => a.status === "pending")?.id ?? s.applications[0]?.id ?? null);
  const [note, setNote] = useState("");
  const app = s.applications.find((a) => a.id === sel);
  const plot = app ? s.plots.find((p) => p.id === app.plotId) : undefined;
  const producer = app ? s.producers.find((p) => p.id === app.producerId) : undefined;
  const zone = plot ? s.zones.find((z) => z.id === plot.zoneId) : undefined;
  const checks = app && plot ? checkDesign(app.design, plot, zone?.kind) : [];
  const reg = app ? s.registry[app.producerId] : undefined;
  const sorted = [...s.applications].sort((a, b) => (a.status === "pending" ? -1 : 1) - (b.status === "pending" ? -1 : 1));

  const decide = (status: "approved" | "changes") => {
    if (!app || !plot) return;
    set((p) => ({
      applications: p.applications.map((a) => (a.id === app.id ? { ...a, status, note: status === "changes" ? note : undefined } : a)),
      plots: p.plots.map((x) => (x.id === plot.id ? { ...x, status: status === "approved" ? "approved" : "held", design: app.design, producerId: app.producerId } : x)),
      inbox: [...p.inbox.map((m) => (m.to === "organizer" && m.ref === plot.code ? { ...m, read: true } : m)),
        status === "approved"
          ? msg(app.producerId, `Approved: your stall on ${plot.code} is on the visitors' live map`, `تم الاعتماد: جناحك في ${plot.code} على خريطة الزوار`, `/visit?plot=${plot.code}`)
          : msg(app.producerId, `Changes asked on ${plot.code}: "${note}"`, `طُلبت تعديلات على ${plot.code}: «${note}»`, "/producer/stall")],
      toast: status === "approved" ? t("Approved. The stall now shows on the visitor map.", "تم الاعتماد. يظهر الجناح الآن على خريطة الزوار.") : t("Sent back with your note", "أُعيد مع ملاحظتك"),
    }));
    setNote("");
  };

  return (
    <div className="pb-10">
      <PageTitle kicker={t("Organizer · applications", "المنظّم · الطلبات")} title={t("Stall designs to review", "تصاميم الأجنحة للمراجعة")}
        sub={t("Exhibitors design their stall on the plot they chose. Check the design fits the plot's rules, then approve or send it back with a note. Plot allocation for the official festival stays with the official app.", "يصمم العارض جناحه على القطعة التي اختارها. تأكد من مطابقة التصميم لقواعد القطعة، ثم اعتمده أو أعده بملاحظة. توزيع قطع المهرجان الرسمي يبقى عبر التطبيق الرسمي.")} />
      {s.applications.length === 0 ? <div className="card text-sm text-ink/60">{t("Nothing to review.", "لا شيء للمراجعة.")}</div> : (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <ul className="divide-y divide-dune border-y border-dune">
            {sorted.map((a) => {
              const pr = s.producers.find((p) => p.id === a.producerId);
              const pl = s.plots.find((p) => p.id === a.plotId);
              return (
                <li key={a.id}>
                  <button onClick={() => setSel(a.id)} className={`w-full px-2 py-3 text-start ${sel === a.id ? "bg-white" : "hover:bg-white/60"}`}>
                    <div className="flex items-center justify-between text-sm font-semibold">{pr ? tr(pr.name) : a.producerId}<span className="chip"><bdi dir="ltr">{pl?.code}</bdi></span></div>
                    <div className={`mt-0.5 text-xs ${a.status === "pending" ? "text-saffron" : a.status === "approved" ? "text-palm" : "text-ink/60"}`}>{t(...STATUS[a.status])}</div>
                  </button>
                </li>
              );
            })}
          </ul>
          {app && plot && producer && (
            <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
              <StallPreview plot={plot} design={app.design} sign={s.lang === "ar" ? app.design.signAr : app.design.signEn} height={400} />
              <div className="card !p-4 text-sm">
                <div className="text-xs text-ink/50"><bdi dir="ltr">{plot.code}</bdi> · {zone && tr(zone.name)} · <bdi dir="ltr">{plot.w} × {plot.d} m, max {plot.maxH} m</bdi></div>
                <h2 className="mt-1 text-lg font-semibold">{tr(producer.name)}</h2>
                <div className="mt-1 text-ink/60">{t("Stall", "الجناح")}: <bdi dir="ltr" className="num">{app.design.w} × {app.design.d} × {app.design.h} m</bdi>, {app.design.tpl}</div>
                <h3 className="mt-4 font-semibold">{t("Plot rules", "قواعد القطعة")}</h3>
                <ul className="mt-1 space-y-1">
                  {checks.map((c, i) => <li key={i} className={c.ok ? "text-ink/80" : "text-saffron"}>{c.ok ? "✓" : "✕"} {t(c.en, c.ar)}</li>)}
                </ul>
                <h3 className="mt-4 font-semibold">{t("Licences (self-declared)", "التراخيص (إقرار ذاتي)")}</h3>
                {reg ? (
                  <ul className="mt-1 space-y-0.5 text-ink/70">
                    <li>{t("Trade licence", "رخصة تجارية")}: {reg.licence}</li>
                    <li>{t("Farm registration", "تسجيل المزرعة")}: {reg.farmReg}</li>
                    <li>{t("Home food permit", "تصريح الأغذية المنزلية")}: {reg.homeFood}</li>
                  </ul>
                ) : <p className="mt-1 text-ink/50">{t("Not filled in on Baqi yet.", "لم تُعبّأ في باقي بعد.")}</p>}
                {app.status === "pending" ? (
                  <>
                    <textarea className="input mt-4 text-sm" rows={2} placeholder={t("Note to the exhibitor (for changes)", "ملاحظة للعارض (للتعديلات)")} value={note} onChange={(e) => setNote(e.target.value)} />
                    <div className="mt-2 flex gap-2">
                      <button className="btn flex-1" disabled={checks.some((c) => !c.ok)} onClick={() => decide("approved")}>{t("Approve", "اعتماد")}</button>
                      <button className="btn-ghost flex-1" disabled={!note.trim()} onClick={() => decide("changes")}>{t("Ask for changes", "اطلب تعديلات")}</button>
                    </div>
                    {checks.some((c) => !c.ok) && <p className="mt-2 text-xs text-saffron">{t("Approval is blocked until every rule passes.", "الاعتماد متوقف حتى تتحقق كل القواعد.")}</p>}
                  </>
                ) : (
                  <p className={`mt-4 font-semibold ${app.status === "approved" ? "text-palm" : "text-ink/70"}`}>{t(...STATUS[app.status])}{app.note && <span className="block font-normal text-ink/60">“{app.note}”</span>}</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
