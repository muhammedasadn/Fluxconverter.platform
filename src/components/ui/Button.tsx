"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { TWEEN_CTA } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "dark" | "white";
  fullWidth?: boolean;
  className?: string;
  external?: boolean;
  disabled?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "dark",
  fullWidth = false,
  className,
  external = false,
  disabled = false,
}: ButtonProps) {
  const baseStyles = cn(
    "inline-flex items-center justify-center gap-[10px] rounded-[45px] preset-btn-label select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4bd927] transition-colors",
    variant === "white"
      ? "bg-white text-black px-[25px] py-[12px] h-[45px] hover:bg-white/90"
      : "bg-[#1c1c1c] text-white px-[25px] py-[15px] hover:bg-[#262626]",
    fullWidth && "w-full",
    disabled && "opacity-60 pointer-events-none",
    className
  );

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseStyles}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          transition={TWEEN_CTA}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <Link href={href} className={cn(fullWidth && "w-full", "inline-block")}>
        <motion.span
          className={baseStyles}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          transition={TWEEN_CTA}
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseStyles}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={TWEEN_CTA}
    >
      {children}
    </motion.button>
  );
}
