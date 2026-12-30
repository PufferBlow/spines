import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export type TextareaProps = ComponentProps<"textarea"> & {
  /** `plain` brings its own classes (the message composer). */
  variant?: "field" | "plain";
};

export function Textarea({ className, variant = "field", ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={
        variant === "plain"
          ? className
          : cn(
              "w-full resize-y rounded-xl border border-border-secondary bg-background px-3.5 py-3 text-[15px] text-text outline-none",
              "placeholder:text-text-muted focus:border-primary/55 focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50",
              className,
            )
      }
      {...props}
    />
  );
}
