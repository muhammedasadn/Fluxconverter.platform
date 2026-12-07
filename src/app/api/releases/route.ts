import { NextResponse } from "next/server";
import { getLatestReleaseSummary } from "@/lib/releases";

export async function GET() {
  const [android, desktop] = await Promise.all([
    getLatestReleaseSummary("android"),
    getLatestReleaseSummary("desktop"),
  ]);

  return NextResponse.json(
    { android, desktop },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
