"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE_META } from "@/data/siteContent";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 810) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b border-[#141414] transition-colors duration-200",
        mobileOpen
          ? "bg-black"
          : "bg-[rgba(5,5,5,0.12)] backdrop-blur-[5px]"
      )}
    >
      <div className="mx-auto flex h-[65px] w-full max-w-[1100px] items-center justify-between px-[20px] min-[1200px]:px-0">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-[8px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4bd927]"
        >
          <Image
            src="/assets/brand/logo.png"
            alt="FluxConvert logo"
            width={24}
            height={24}
            priority
            className="h-[24px] w-[24px] rounded-[4px] object-contain"
          />
          <span className="font-display-cv text-[18px] font-bold leading-[1.2] tracking-[-0.03em] text-white">
            {SITE_META.brandName}
          </span>
        </Link>

        {/* Desktop & Tablet Navigation (>= 810px) */}
        <nav
          aria-label="Primary"
          className="hidden min-[810px]:flex items-center gap-[24px]"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="preset-small-p nav-link-transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4bd927]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle (< 810px) */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative flex h-[28px] w-[28px] items-center justify-center min-[810px]:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4bd927]"
        >
          <motion.span
            animate={
              mobileOpen
                ? { rotate: 45, y: 0 }
                : { rotate: 0, y: -4 }
            }
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="absolute h-[1.75px] w-[18px] rounded-full bg-white"
          />
          <motion.span
            animate={
              mobileOpen
                ? { rotate: -45, y: 0 }
                : { rotate: 0, y: 4 }
            }
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="absolute h-[1.75px] w-[18px] rounded-full bg-white"
          />
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.44, 0, 0.56, 1] }}
            className="overflow-hidden border-b border-[#141414] bg-black min-[810px]:hidden"
          >
            <div className="flex flex-col gap-[24px] px-[24px] pt-[16px] pb-[32px]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="preset-body-p nav-link-transition w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
