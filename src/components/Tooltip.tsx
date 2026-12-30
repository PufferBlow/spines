import type { ReactNode } from "react";
import { TooltipContent, TooltipProvider, TooltipRoot, TooltipTrigger } from "./ui/tooltip";

/** An inverted (white) label shown beside its trigger on hover or keyboard focus. The trigger must take a ref. */
export function Tooltip({ label, children, side = "top" }: { label: ReactNode; children: ReactNode; side?: "top" | "right" | "bottom" }) {
  return (
    <TooltipProvider delayDuration={200}>
      <TooltipRoot>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side={side}>{label}</TooltipContent>
      </TooltipRoot>
    </TooltipProvider>
  );
}
