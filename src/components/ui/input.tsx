import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export type InputProps = ComponentProps<"input"> & {
  error?: string;
  /** `field` is the raised box with room for an error under it; `plain` is a bare input that brings its own classes. */
  variant?: "field" | "plain";
};

export function Input({ className, error, variant = "field", ...props }: InputProps) {
  if (variant === "plain") return <input data-slot="input" className={className} {...props} />;
  return (
    <div className="w-full">
      <input
        data-slot="input"
        aria-invalid={error ? true : undefined}
        className={cn(
          "h-11 w-full min-w-0 rounded-md border-0 bg-surface-secondary px-3.5 text-[14.5px] text-text",
          "placeholder:text-text-muted transition-shadow duration-(--motion-fast)",
          // Focus is a 2px white ring offset by 2; an error is a 1px inset line in the danger colour.
          "focus:outline-none focus:shadow-[0_0_0_2px_var(--color-background-secondary),0_0_0_4px_var(--color-text)]",
          error && "shadow-[inset_0_0_0_1px_var(--color-error)]",
          className,
        )}
        {...props}
      />
      {error && <p className="pb-error mt-1.5">{error}</p>}
    </div>
  );
}
