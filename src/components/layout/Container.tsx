import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "narrow";
  className?: string;
}

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        size === "narrow" ? "max-w-[800px]" : "max-w-[1100px]",
        className
      )}
    >
      {children}
    </div>
  );
}
