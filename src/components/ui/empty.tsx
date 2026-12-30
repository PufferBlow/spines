import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Empty({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("flex flex-col items-center justify-center gap-2.5 py-12 text-center", className)} {...props} />;
}

export function EmptyMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-media" className={cn("text-text-muted", className)} {...props} />;
}

export function EmptyTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="empty-title" className={cn("pb-title m-0 text-xl", className)} {...props} />;
}

export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("m-0 max-w-[280px] text-[13px] text-text-tertiary", className)} {...props} />;
}

export function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("mt-2", className)} {...props} />;
}
