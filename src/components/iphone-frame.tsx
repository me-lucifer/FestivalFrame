import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function IphoneFrame({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn(
      "relative bg-neutral-900 border-4 border-neutral-700 rounded-[48px] shadow-2xl transition-all",
      "w-full max-w-[428px] h-[90vh] md:h-[880px] md:max-h-[880px]",
      className
    )}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-neutral-900 rounded-b-2xl z-20" />
      
      <div className="absolute -left-1 top-28 h-16 w-1 bg-neutral-700 rounded-l-sm" />
      <div className="absolute -left-1 top-48 h-16 w-1 bg-neutral-700 rounded-l-sm" />
      
      <div className="absolute -right-1 top-40 h-24 w-1 bg-neutral-700 rounded-r-sm" />

      <div className="relative w-full h-full bg-background rounded-[40px] overflow-hidden">
        {children}
      </div>
    </div>
  );
}
