import { NextResponse } from "next/server";
import { EU_UK } from "@/content/regions";
import { ipCountry } from "@/lib/request";

/**
 * Does this visitor need the EU/UK cross-border notice? Answered here rather
 * than in the layout so every page stays pre-rendered: reading request headers
 * in the layout would render the whole site per request.
 *
 * Only the yes/no leaves the server, never the country. In development there
 * is no geolocation, so `?country=FR` stands in for testing.
 */
export async function GET(req: Request) {
  const dev = process.env.NODE_ENV === "development";
  const override = dev ? new URL(req.url).searchParams.get("country")?.toUpperCase() : null;
  const country = override ?? ipCountry(req);

  return NextResponse.json(
    { notice: country ? EU_UK.has(country) : false },
    // Per visitor: must never be cached and served to someone else.
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
