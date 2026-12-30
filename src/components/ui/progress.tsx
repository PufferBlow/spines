import type { ComponentProps } from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

/** The track is the raised surface and the fill is white: progress is not an identity colour. No `value` means unknown. */
export function Progress({ className, value, ...props }: ComponentProps<typeof ProgressPrimitive.Root>) {
  const known = typeof value === "number";
  return (
    <ProgressPrimitive.Root data-slot="progress" value={value} className={cn("h-1.5 w-full overflow-hidden rounded-pill bg-surface-tertiary", className)} {...props}>
      <ProgressPrimitive.Indicator
        className={cn("h-full rounded-pill bg-text", known ? "transition-[width] duration-(--motion-base) ease-(--motion-ease-out)" : "animate-pulse")}
        style={{ width: known ? `${value}%` : "40%" }}
      />
    </ProgressPrimitive.Root>
  );
}
