import Link from "next/link";
import Image from "next/image";
import {
  InstagramSocialIcon,
  XSocialIcon,
  YouTubeSocialIcon,
} from "@/components/ui/Icons";
import { FOOTER_CONTENT, SITE_META } from "@/data/siteContent";

function SocialIcon({ name }: { name: string }) {
  if (name === "X") return <XSocialIcon size={18} />;
  if (name === "Instagram") return <InstagramSocialIcon size={18} />;
  return <YouTubeSocialIcon size={18} />;
}

export function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-black pt-[80px] pr-[64px] pb-0 pl-[64px] max-[1199.98px]:pt-[64px] max-[1199.98px]:px-[32px] max-[809.98px]:pt-[56px] max-[809.98px]:px-[24px]">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-[48px] max-[809.98px]:gap-[40px]">
        {/* Top Row: Brand + 3 Navigation Columns */}
        <div className="flex flex-row items-start justify-between gap-[48px] max-[809.98px]:flex-col max-[809.98px]:gap-[36px]">
          <div className="flex max-w-[260px] flex-col gap-[16px]">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-[8px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4bd927]"
            >
              <Image
                src="/assets/brand/logo.png"
                alt="FluxConvert logo"
                width={24}
                height={24}
                className="h-[24px] w-[24px] rounded-[4px] object-contain"
              />
              <span className="font-display-cv text-[18px] font-bold leading-[1.2] tracking-[-0.03em] text-white">
                {SITE_META.brandName}
              </span>
            </Link>
            <p className="preset-small-p text-white/60">{SITE_META.tagline}</p>
          </div>

          <div className="flex flex-row gap-[56px] max-[809.98px]:flex-col max-[809.98px]:gap-[28px]">
            {FOOTER_CONTENT.columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-[14px]">
                <h2 className="preset-small-p font-semibold text-white">
                  {col.title}
                </h2>
                <ul className="flex flex-col gap-[10px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="preset-small-p nav-link-transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4bd927]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/[0.08]" />

        {/* Copyright & Social Icons */}
        <div className="flex flex-row items-center justify-between gap-[16px] max-[809.98px]:flex-col max-[809.98px]:items-start">
          <p className="preset-caption-p text-white/60">
            {SITE_META.copyright}
          </p>
          <div className="flex items-center gap-[16px]">
            {FOOTER_CONTENT.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                className="nav-link-transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4bd927]"
              >
                <SocialIcon name={soc.name} />
              </a>
            ))}
          </div>
        </div>

        {/* Giant Cropped Wordmark */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden select-none pt-[8px]"
        >
          <svg
            viewBox="0 0 1072 205"
            className="block w-full h-auto"
            preserveAspectRatio="xMidYMin meet"
          >
            <text
              x="50%"
              y="182"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.16)"
              className="font-display-cv font-bold"
              style={{
                fontSize: "205px",
                letterSpacing: "-0.03em",
              }}
            >
              {SITE_META.wordmarkText}
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
