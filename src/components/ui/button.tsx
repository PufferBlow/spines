import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../../lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "destructive" | "success" | "warning" | "link" | "plain";
export type ButtonSize = "sm" | "md" | "lg" | "icon-xs" | "icon-sm" | "icon" | "none";

const shape =
  "pb-label-button inline-flex shrink-0 items-center justify-center gap-2 border-0 transition-[background-color,color,transform] duration-(--motion-fast) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-faint disabled:active:scale-100";

export const buttonVariants = cva("", {
  variants: {
    variant: {
      // Primary is the only white surface on a screen.
      primary: `${shape} bg-primary text-on-primary hover:bg-white active:scale-[0.97]`,
      secondary: `${shape} bg-surface-secondary text-text hover:bg-surface-tertiary active:scale-[0.97]`,
      ghost: `${shape} border border-border bg-transparent text-text hover:bg-surface-secondary`,
      danger: `${shape} bg-error/14 text-error-text hover:bg-error/22 active:scale-[0.97]`,
      // The final yes to something that can't be undone. `danger` only leads there. Darkened so white text reads on it.
      destructive: `${shape} bg-[color-mix(in_srgb,var(--color-error)_80%,black)] text-on-error hover:bg-[color-mix(in_srgb,var(--color-error)_90%,black)] active:scale-[0.97]`,
      warning: `${shape} bg-warning/14 text-warning hover:bg-warning/22 active:scale-[0.97]`,
      success: `${shape} bg-success/14 text-success hover:bg-success/22 active:scale-[0.97]`,
      link: "cursor-pointer border-0 bg-transparent p-0 text-text underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-40",
      // No look of its own: rows, tiles, icon toggles and other controls that bring their own classes.
      plain: "",
    },
    size: {
      sm: "h-8 rounded-sm px-3",
      md: "h-10 rounded-md px-[18px]",
      lg: "h-12 rounded-md px-6",
      "icon-xs": "size-6 rounded-sm p-0",
      "icon-sm": "size-8 rounded-sm p-0",
      icon: "size-9 rounded-md p-0",
      none: "",
    },
  },
});

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  /** Give the look to the child (a link, say) instead of drawing a `<button>`. */
  asChild?: boolean;
};

export function Button({ variant = "primary", size, fullWidth, loading, asChild = false, className, children, disabled, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const off = disabled || loading;
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size: size ?? (variant === "plain" || variant === "link" ? "none" : "md") }), fullWidth && "w-full", className)}
      {...props}
      disabled={off}
      aria-disabled={off || props["aria-disabled"]}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading && (
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          )}
          {children}
        </>
      )}
    </Comp>
  );
}
