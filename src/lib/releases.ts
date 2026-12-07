export type PlatformKey = "android" | "desktop";

export interface GitHubAssetRecord {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface ResolvedAsset {
  version: string;
  assetName: string;
  downloadUrl: string;
  sizeBytes: number;
}

export interface PlatformReleaseSummary {
  version: string;
  assets: Record<string, ResolvedAsset>;
}

const REPO_CONFIG: Record<PlatformKey, { ownerRepo: string; fallbackVersion: string }> = {
  android: {
    ownerRepo: "muhammedasadn/mediaconverter",
    fallbackVersion: "v1.2.23",
  },
  desktop: {
    ownerRepo: "muhammedasadn/mediaconverter-desktop",
    fallbackVersion: "v1.2.0",
  },
};

const FALLBACK_ASSETS: Record<PlatformKey, Record<string, { name: string; sizeBytes: number }>> = {
  android: {
    arm64: { name: "MediaConverter-v1.2.23-arm64-v8a-debug.apk", sizeBytes: 88863593 },
    universal: { name: "MediaConverter-v1.2.23-universal-debug.apk", sizeBytes: 234455305 },
    x86_64: { name: "MediaConverter-v1.2.23-x86_64-debug.apk", sizeBytes: 91865581 },
    armv7: { name: "MediaConverter-v1.2.23-armeabi-v7a-debug.apk", sizeBytes: 82190557 },
  },
  desktop: {
    windows: { name: "Media.Converter_1.2.0_x64-setup.exe", sizeBytes: 2408684 },
    "windows-msi": { name: "Media.Converter_1.2.0_x64_en-US.msi", sizeBytes: 3330048 },
    macos: { name: "Media.Converter_1.2.0_universal.dmg", sizeBytes: 5920601 },
    linux: { name: "Media.Converter_1.2.0_amd64.AppImage", sizeBytes: 87263736 },
    "linux-deb": { name: "Media.Converter_1.2.0_amd64.deb", sizeBytes: 3856862 },
  },
};

const CACHE_TTL_MS = 5 * 60 * 1000;
const releaseCache = new Map<
  PlatformKey,
  { expiresAt: number; data: PlatformReleaseSummary }
>();

function pickAssetForTarget(
  platform: PlatformKey,
  target: string,
  assets: GitHubAssetRecord[]
): GitHubAssetRecord | undefined {
  const lower = (a: GitHubAssetRecord) => a.name.toLowerCase();

  if (platform === "android") {
    switch (target) {
      case "arm64":
        return assets.find((a) => lower(a).includes("arm64-v8a") && lower(a).endsWith(".apk"));
      case "universal":
        return assets.find((a) => lower(a).includes("universal") && lower(a).endsWith(".apk"));
      case "x86_64":
        return assets.find((a) => lower(a).includes("x86_64") && lower(a).endsWith(".apk"));
      case "armv7":
        return assets.find((a) => lower(a).includes("armeabi-v7a") && lower(a).endsWith(".apk"));
      default:
        return assets.find((a) => lower(a).includes("arm64-v8a") && lower(a).endsWith(".apk"));
    }
  }

  switch (target) {
    case "windows":
      return (
        assets.find((a) => lower(a).endsWith("-setup.exe")) ??
        assets.find((a) => lower(a).endsWith(".exe"))
      );
    case "windows-msi":
      return assets.find((a) => lower(a).endsWith(".msi"));
    case "macos":
      return assets.find((a) => lower(a).endsWith(".dmg"));
    case "linux":
      return assets.find((a) => lower(a).endsWith(".appimage"));
    case "linux-deb":
      return assets.find((a) => lower(a).endsWith(".deb"));
    default:
      return assets.find((a) => lower(a).endsWith("-setup.exe"));
  }
}

function buildFallbackSummary(platform: PlatformKey): PlatformReleaseSummary {
  const { ownerRepo, fallbackVersion } = REPO_CONFIG[platform];
  const entries = FALLBACK_ASSETS[platform];
  const mapped: Record<string, ResolvedAsset> = {};

  for (const [target, info] of Object.entries(entries)) {
    mapped[target] = {
      version: fallbackVersion,
      assetName: info.name,
      downloadUrl: `https://github.com/${ownerRepo}/releases/download/${fallbackVersion}/${info.name}`,
      sizeBytes: info.sizeBytes,
    };
  }
  return { version: fallbackVersion, assets: mapped };
}

export async function getLatestReleaseSummary(
  platform: PlatformKey
): Promise<PlatformReleaseSummary> {
  const now = Date.now();
  const cached = releaseCache.get(platform);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const { ownerRepo } = REPO_CONFIG[platform];
  const targets = Object.keys(FALLBACK_ASSETS[platform]);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      `https://api.github.com/repos/${ownerRepo}/releases/latest`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "FluxConvert-Website/1.0",
        },
        signal: controller.signal,
        cache: "no-store",
      }
    );
    clearTimeout(timer);

    if (!res.ok) {
      return buildFallbackSummary(platform);
    }

    const payload = (await res.json()) as {
      tag_name?: string;
      assets?: GitHubAssetRecord[];
    };

    const version = payload.tag_name?.trim() || REPO_CONFIG[platform].fallbackVersion;
    const rawAssets = Array.isArray(payload.assets) ? payload.assets : [];
    const fallback = buildFallbackSummary(platform);
    const resolved: Record<string, ResolvedAsset> = {};

    for (const target of targets) {
      const match = pickAssetForTarget(platform, target, rawAssets);
      resolved[target] = match
        ? {
            version,
            assetName: match.name,
            downloadUrl: match.browser_download_url,
            sizeBytes: match.size,
          }
        : fallback.assets[target];
    }

    const summary: PlatformReleaseSummary = { version, assets: resolved };
    releaseCache.set(platform, { expiresAt: now + CACHE_TTL_MS, data: summary });
    return summary;
  } catch {
    return cached?.data ?? buildFallbackSummary(platform);
  }
}

export async function resolveReleaseAsset(
  platform: PlatformKey,
  target: string
): Promise<ResolvedAsset | null> {
  const summary = await getLatestReleaseSummary(platform);
  return summary.assets[target] ?? null;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 100) return `${Math.round(mb)} MB`;
  return `${mb.toFixed(1)} MB`;
}
