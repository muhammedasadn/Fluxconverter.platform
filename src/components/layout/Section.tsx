import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Section({ id, children, className, ariaLabel }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "relative w-full flex flex-col items-center justify-center overflow-hidden section-pad",
        className
      )}
    >
      {children}
    </section>
  );
}
