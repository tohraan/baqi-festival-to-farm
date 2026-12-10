// Wordmark: Arabic first, set inside a date-box stamp. Latin name follows.
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex items-center gap-2" aria-label="Baqi">
      <span className={`inline-grid place-items-center border-[1.5px] border-saffron font-bold leading-none text-saffron ${big ? "h-12 px-3 text-3xl" : "h-8 px-2 text-xl"}`}
        style={{ fontFamily: "var(--font-plex)", borderRadius: 3 }}>باقي</span>
      <span className={`font-semibold tracking-tight text-ink ${big ? "text-2xl" : "text-base"}`}>Baqi</span>
    </span>
  );
}
