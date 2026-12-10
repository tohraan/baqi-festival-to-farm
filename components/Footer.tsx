"use client";
import { useStore } from "@/lib/store";

export function Footer() {
  const { t } = useStore();
  return (
    <footer className="rule mx-auto max-w-6xl px-4 py-8 text-xs leading-relaxed text-ink/55 sm:px-6">
      {t(
        "Baqi is a prototype built for the Tatweer hackathon. The farms, people and figures in it are invented for the demo, except where a source is named. The market layout is illustrative and crowd levels are simulated. Vendor registration for Liwa goes through the official festival app, not Baqi.",
        "«باقي» نموذج أولي صُنع لهاكاثون تطوير. المزارع والأشخاص والأرقام فيه مُختلَقة للعرض، إلا حيث يُذكر المصدر. مخطط السوق توضيحي ومستويات الازدحام محاكاة. تسجيل العارضين في ليوا يتم عبر تطبيق المهرجان الرسمي، لا عبر «باقي».",
      )}
    </footer>
  );
}
