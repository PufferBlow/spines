import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/utils";

const paddingClasses = { none: "", sm: "p-3", md: "p-4", lg: "p-6" };

export type CardProps = ComponentProps<"div"> & {
  padding?: keyof typeof paddingClasses;
  /** Give the look to the child (a `<section>`, say) instead of drawing a `<div>`. */
  asChild?: boolean;
};

export function Card({ className, padding = "md", asChild = false, ...props }: CardProps) {
  const Comp = asChild ? Slot.Root : "div";
  return <Comp data-slot="card" className={cn("rounded-xl bg-background-secondary", paddingClasses[padding], className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex items-start justify-between gap-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 data-slot="card-title" className={cn("pb-title m-0", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("m-0 mt-1 text-[13px] text-text-tertiary", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={className} {...props} />;
}
