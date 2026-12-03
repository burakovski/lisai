import { NextResponse } from "next/server";
import byPlaces from "@/data/by-places.json";

type Place = { z: string; c: string; r: string };

const places = byPlaces as Place[];

function scorePlace(city: string, q: string, tokens: string[]) {
  if (city.includes(q)) return 100 + Math.min(city.length, 40);
  const matched = tokens.filter((t) => city.includes(t));
  if (matched.length === tokens.length && tokens.length > 0) {
    return 80 + matched.join("").length;
  }
  const long = [...tokens].sort((a, b) => b.length - a.length)[0];
  if (long && long.length >= 4 && city.includes(long)) {
    return 40 + long.length;
  }
  return 0;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const qRaw = (searchParams.get("q") || "").trim().toLocaleLowerCase("ru-RU");
  if (qRaw.length < 2) {
    return NextResponse.json([]);
  }

  const tokens = qRaw.split(/\s+/).filter(Boolean);
  const scored: Array<{ p: Place; score: number }> = [];

  for (const p of places) {
    const city = p.c.toLocaleLowerCase("ru-RU");
    const score = scorePlace(city, qRaw, tokens);
    if (score > 0) scored.push({ p, score });
  }

  scored.sort((a, b) => b.score - a.score || a.p.c.localeCompare(b.p.c, "ru"));

  const seen = new Set<string>();
  const out: Array<{ zip: string; city: string; region: string }> = [];
  for (const row of scored) {
    const key = `${row.p.c}::${row.p.r}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ zip: row.p.z, city: row.p.c, region: row.p.r });
    if (out.length >= 12) break;
  }

  return NextResponse.json(out);
}
