"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Monitor, Smartphone, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import {
  ANDROID_BUILDS,
  DESKTOP_BUILDS,
  SITE_META,
  type DownloadBuild,
} from "@/data/siteContent";

interface ReleaseAssetInfo {
  version: string;
  assetName: string;
  downloadUrl: string;
  sizeBytes: number;
}

interface ReleasesApiResponse {
  android?: { version: string; assets: Record<string, ReleaseAssetInfo> };
  desktop?: { version: string; assets: Record<string, ReleaseAssetInfo> };
}

type DesktopTargetKey = "windows" | "macos" | "linux";

const DESKTOP_QUICK_LABELS: Record<DesktopTargetKey, string> = {
  windows: "Download for Windows (.exe)",
  macos: "Download for macOS (.dmg)",
  linux: "Download for Linux (.AppImage)",
};

const emptySubscribe = () => () => {};

function getClientDesktopTarget(): DesktopTargetKey {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("mac os") || ua.includes("macintosh")) return "macos";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "windows";
}

function getServerDesktopTarget(): DesktopTargetKey {
  return "windows";
}

function formatSizeMb(bytes: number | undefined, fallback: string): string {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return fallback;
  const mb = bytes / (1024 * 1024);
  return mb >= 100 ? `${Math.round(mb)} MB` : `${mb.toFixed(1)} MB`;
}

export function DownloadCatalogClient() {
  const [live, setLive] = useState<ReleasesApiResponse | null>(null);
  const [startedFile, setStartedFile] = useState<string | null>(null);
  const desktopTarget = useSyncExternalStore(
    emptySubscribe,
    getClientDesktopTarget,
    getServerDesktopTarget
  );
  const desktopQuick = {
    target: desktopTarget,
    label: DESKTOP_QUICK_LABELS[desktopTarget],
  };

  useEffect(() => {
    let active = true;
    fetch("/api/releases")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: ReleasesApiResponse | null) => {
        if (active && data) setLive(data);
      })
      .catch(() => {
        // Static metadata fallback remains active if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const notifyDownload = (name: string) => {
    setStartedFile(name);
    setTimeout(() => {
      setStartedFile((cur) => (cur === name ? null : cur));
    }, 4500);
  };

  const renderBuildCard = (
    build: DownloadBuild,
    versionTag?: string,
    liveAsset?: ReleaseAssetInfo
  ) => {
    const sizeText = formatSizeMb(liveAsset?.sizeBytes, build.size);
    const dynamicBadge = versionTag
      ? build.id === "arm64" || build.id === "windows"
        ? `${versionTag} · Recommended`
        : build.id === "macos"
          ? `${versionTag} · Universal`
          : build.badge
            ? versionTag
            : undefined
      : build.badge;

    return (
      <a
        key={build.id}
        href={build.href}
        download={liveAsset?.assetName ?? ""}
        onClick={() => notifyDownload(liveAsset?.assetName ?? build.name)}
        className="group flex items-center justify-between gap-[16px] rounded-[16px] bg-[#1c1c1c] p-[16px] transition-colors hover:bg-[#242424] focus-visible:outline-2 focus-visible:outline-[#4bd927]"
      >
        <div className="flex flex-col gap-[4px]">
          <div className="flex items-center gap-[8px]">
            <span className="preset-small-p font-semibold text-white">
              {build.name}
            </span>
            {dynamicBadge && (
              <span className="rounded-full bg-[#4bd927]/15 px-[8px] py-[2px] text-[11px] font-medium text-[#4bd927]">
                {dynamicBadge}
              </span>
            )}
          </div>
          <span className="preset-caption-p text-white/60">
            {build.subtitle}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-[8px] text-white/80 group-hover:text-white">
          <span className="preset-caption-p">{sizeText}</span>
          <Download size={16} className="text-[#4bd927]" />
        </div>
      </a>
    );
  };

  return (
    <>
      {/* Direct 1-Click Quick Download Buttons */}
      <div className="flex flex-col items-center gap-[12px]">
        <div className="flex flex-wrap items-center justify-center gap-[12px] pt-[8px]">
          <a
            href="/api/download?platform=android&target=arm64"
            download
            onClick={() =>
              notifyDownload(
                live?.android?.assets?.arm64?.assetName ?? "Android APK (arm64-v8a)"
              )
            }
            className="inline-flex h-[45px] items-center justify-center gap-[10px] rounded-[45px] bg-white px-[25px] py-[12px] text-black preset-btn-label transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4bd927]"
          >
            <Smartphone size={18} />
            Direct Android APK {live?.android?.version ? `(${live.android.version})` : ""}
          </a>
          <a
            href={`/api/download?platform=desktop&target=${desktopQuick.target}`}
            download
            onClick={() =>
              notifyDownload(
                live?.desktop?.assets?.[desktopQuick.target]?.assetName ??
                  desktopQuick.label
              )
            }
            className="inline-flex items-center justify-center gap-[10px] rounded-[45px] bg-[#1c1c1c] px-[25px] py-[15px] text-white preset-btn-label transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4bd927]"
          >
            <Monitor size={18} />
            {desktopQuick.label} {live?.desktop?.version ? `(${live.desktop.version})` : ""}
          </a>
        </div>
        {startedFile && (
          <div className="inline-flex items-center gap-[8px] rounded-full bg-[#4bd927]/15 px-[14px] py-[6px] preset-caption-p text-[#4bd927]">
            <CheckCircle2 size={14} />
            <span>Starting direct download: {startedFile}</span>
          </div>
        )}
      </div>

      {/* Android & Desktop Releases Grid */}
      <div className="grid w-full grid-cols-2 gap-[24px] max-[1199.98px]:grid-cols-1">
        {/* Android App Card */}
        <Card className="flex flex-col gap-[24px]">
          <div
            id="android"
            className="scroll-mt-[96px] flex items-center justify-between gap-[16px]"
          >
            <div className="flex items-center gap-[12px]">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1c1c1c] text-[#4bd927]">
                <Smartphone size={22} />
              </div>
              <div>
                <h2 className="font-display-cv text-[24px] font-bold tracking-[-0.03em] text-white">
                  MediaConverter Android
                </h2>
                <p className="preset-caption-p text-white/60">
                  {live?.android?.version ? `${live.android.version} · ` : ""}
                  Android 7.0 – 15+ (API 24–35) · Jetpack Compose M3
                </p>
              </div>
            </div>
            <a
              href={SITE_META.androidRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[4px] preset-caption-p nav-link-transition"
            >
              Source
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="flex flex-col gap-[12px]">
            {ANDROID_BUILDS.map((build) =>
              renderBuildCard(
                build,
                live?.android?.version,
                live?.android?.assets?.[build.id]
              )
            )}
          </div>
        </Card>

        {/* Desktop App Card */}
        <Card className="flex flex-col gap-[24px]">
          <div
            id="desktop"
            className="scroll-mt-[96px] flex items-center justify-between gap-[16px]"
          >
            <div className="flex items-center gap-[12px]">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1c1c1c] text-[#4bd927]">
                <Monitor size={22} />
              </div>
              <div>
                <h2 className="font-display-cv text-[24px] font-bold tracking-[-0.03em] text-white">
                  MediaConverter Desktop
                </h2>
                <p className="preset-caption-p text-white/60">
                  {live?.desktop?.version ? `${live.desktop.version} · ` : ""}
                  Windows · macOS · Linux · Tauri v2 + Rust
                </p>
              </div>
            </div>
            <a
              href={SITE_META.desktopRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[4px] preset-caption-p nav-link-transition"
            >
              Source
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="flex flex-col gap-[12px]">
            {DESKTOP_BUILDS.map((build) =>
              renderBuildCard(
                build,
                live?.desktop?.version,
                live?.desktop?.assets?.[build.id]
              )
            )}
          </div>
        </Card>
      </div>
    </>
  );
}
