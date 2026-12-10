import { summarize } from "@/lib/impact";
import { buildSeedLedger } from "@/lib/seed";

export function GET(req: Request) {
  const producer = new URL(req.url).searchParams.get("producer") ?? undefined;
  const { live, ...metrics } = summarize(buildSeedLedger(), producer);
  void live;
  return Response.json({ note: "Seed data, illustrative. Definitions: docs/actions.md", metrics });
}
