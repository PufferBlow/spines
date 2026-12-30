import type { ComponentProps } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return <DialogPrimitive.Overlay data-slot="dialog-overlay" className={cn("fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4", className)} {...props} />;
}

/**
 * The dialog's box, centred by the overlay it sits in, with focus kept inside it. `overlayClassName` places it
 * elsewhere (top aligned, full screen); `plain` drops the card's own look for dialogs that draw their own.
 */
export function DialogContent({
  className,
  overlayClassName,
  plain = false,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { overlayClassName?: string; plain?: boolean }) {
  return (
    <DialogPortal>
      <DialogOverlay className={overlayClassName}>
        <DialogPrimitive.Content
          data-slot="dialog-content"
          aria-modal="true"
          className={plain ? cn("outline-none", className) : cn("max-h-full w-full max-w-md overflow-y-auto rounded-xl bg-surface-tertiary p-6 shadow-modal outline-none", className)}
          {...props}
        />
      </DialogOverlay>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("mb-4", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("mt-6 flex justify-end gap-2", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" className={cn("pb-title m-0", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description data-slot="dialog-description" className={cn("m-0 mt-1.5 text-sm text-text-tertiary", className)} {...props} />;
}
