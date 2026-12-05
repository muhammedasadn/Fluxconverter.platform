import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "default" | "compact" | "none";
}

export function Card({ children, className, padding = "default" }: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-[24px] bg-[#141414] card-ring overflow-hidden",
        padding === "default" && "p-[32px] max-[809px]:p-[24px]",
        padding === "compact" && "p-[24px]",
        className
      )}
    >
      {children}
    </div>
  );
}
