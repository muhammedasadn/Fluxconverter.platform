import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Badge({ icon, children, className }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-[8px] rounded-[63px] bg-[#141414] py-[8px] pr-[16px] pl-[14px] preset-small-p text-white",
        className
      )}
    >
      {icon && <span className="text-[#4bd927] shrink-0">{icon}</span>}
      <span className="whitespace-nowrap">{children}</span>
    </div>
  );
}
