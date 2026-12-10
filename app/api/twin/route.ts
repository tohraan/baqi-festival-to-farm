import { snapshot } from "@/lib/sim";

// GET /api/twin?t=1215  → simulated occupancy per zone at minute t (default: a festival evening, 20:15).
// This is the seam where real gate counters or ticket scans would plug in.
export async function GET(req: Request) {
  const t = Number(new URL(req.url).searchParams.get("t") ?? 1215);
  return Response.json({ simulated: true, ...snapshot(Number.isFinite(t) ? t : 1215) });
}
