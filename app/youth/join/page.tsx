"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { PageTitle } from "@/components/ui";

const ROLES = [["host", "Host", "مضيف"], ["guide", "Guide (licence needed)", "مرشد (يتطلب ترخيصاً)"], ["stall", "Stall host", "مضيف جناح"], ["volunteer", "Volunteer", "متطوع"], ["performer", "Performer", "مؤدٍ"], ["creator", "Creator", "صانع محتوى"]];

export default function Join() {
  const { t } = useStore();
  const [roles, setRoles] = useState<string[]>(["host", "stall"]);
  const [lic, setLic] = useState("");
  const wantsGuide = roles.includes("guide");
  return (
    <div className="mx-auto max-w-xl">
      <PageTitle kicker={t("Youth sign-up", "تسجيل الشباب")} title={t("Earn by hosting visitors in your region", "اكسب من استضافة الزوار في منطقتك")} />
      <div className="card space-y-4">
        <label className="block text-sm font-medium">{t("Name", "الاسم")}<input className="input mt-1" defaultValue="Hamad" /></label>
        <label className="block text-sm font-medium">{t("Town", "المدينة")}<input className="input mt-1" defaultValue="Madinat Zayed" /></label>
        <div><div className="text-sm font-medium">{t("Roles", "الأدوار")}</div>
          <div className="mt-2 flex flex-wrap gap-1.5">{ROLES.map(([k, en, ar]) => <button key={k} onClick={() => setRoles(roles.includes(k) ? roles.filter((r) => r !== k) : [...roles, k])} className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-palm/30 ${roles.includes(k) ? "bg-palm text-white" : ""}`}>{t(en, ar)}</button>)}</div></div>
        <label className="block text-sm font-medium">{t("Volunteers.ae ID (optional)", "رقم Volunteers.ae (اختياري)")}<input className="input mt-1" dir="ltr" placeholder="VOL-…" /></label>
        <label className="block text-sm font-medium">{t("DCT tourist-guide licence no. (for the guide role)", "رقم ترخيص المرشد السياحي (لدور المرشد)")}<input className="input mt-1" dir="ltr" value={lic} onChange={(e) => setLic(e.target.value)} /></label>
        {wantsGuide && !lic && <div className="rounded-2xl bg-saffron/15 p-3 text-sm">{t("Without a licence you'll be listed as a host, not a guide. DCT runs an Emirati tourist-guide training & licensing programme.", "بدون ترخيص ستُدرج كمضيف وليس مرشداً. لدى دائرة الثقافة والسياحة برنامج تدريب وترخيص المرشدين الإماراتيين.")}</div>}
        <div className="text-xs text-date/60">{t("Self-declared in this demo; not verified with DCT or Volunteers.ae.", "إقرار ذاتي في هذا العرض؛ لا تحقق مع الدائرة أو Volunteers.ae.")}</div>
        <Link href="/youth" className="btn w-full">{t("Save profile", "احفظ الملف")}</Link>
      </div>
    </div>
  );
}
