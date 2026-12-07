import { NextRequest, NextResponse } from "next/server";
import { resolveReleaseAsset, type PlatformKey } from "@/lib/releases";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const platformParam = searchParams.get("platform");
  const targetParam = searchParams.get("target") ?? "";

  if (platformParam !== "android" && platformParam !== "desktop") {
    return NextResponse.json(
      { error: "Invalid platform parameter" },
      { status: 400 }
    );
  }

  const platform: PlatformKey = platformParam;
  const fallbackTarget = platform === "android" ? "arm64" : "windows";
  const target = targetParam.trim() || fallbackTarget;

  const asset = await resolveReleaseAsset(platform, target);
  if (!asset) {
    return NextResponse.json(
      { error: "Requested installer target not found" },
      { status: 404 }
    );
  }

  return NextResponse.redirect(asset.downloadUrl, {
    status: 307,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
