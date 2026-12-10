import { draftFromTranscript } from "@/lib/parseListing";

export async function POST(req: Request) {
  const { transcript } = (await req.json().catch(() => ({}))) as { transcript?: string };
  if (!transcript || typeof transcript !== "string" || transcript.length > 2000) {
    return Response.json({ error: "transcript required" }, { status: 400 });
  }
  return Response.json({ drafts: draftFromTranscript(transcript), engine: "rule-based draft (demo)", label: "AI draft, please confirm" });
}
