import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

export type BadgeVariant = "default" | "success" | "warning" | "error" | "info";

// Meaning keeps its colour (it is status, not decoration); the neutral badge is the host pill.
export const badgeVariants = cva("inline-flex h-[22px] items-center gap-1.5 rounded-pill px-2 text-xs font-medium", {
  variants: {
    variant: {
      default: "bg-surface-secondary text-text-tertiary",
      success: "bg-success/14 text-success",
      warning: "bg-warning/14 text-warning",
      error: "bg-error/14 text-error-text",
      info: "bg-info/14 text-info",
    },
  },
  defaultVariants: { variant: "default" },
});

export type BadgeProps = ComponentProps<"span"> & { variant?: BadgeVariant };

export function Badge({ variant, className, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
