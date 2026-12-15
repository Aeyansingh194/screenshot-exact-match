import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  side?: "left" | "right";
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({ open, onOpenChange, title, description, side = "right", children, footer }: Props) {
  useScrollLock(open);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/55 duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          className={cn(
            "fixed inset-y-0 z-50 flex w-full max-w-md flex-col bg-background text-foreground shadow-none duration-500 ease-out outline-hidden data-[state=closed]:animate-out data-[state=open]:animate-in",
            side === "right"
              ? "right-0 border-l border-border data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
              : "left-0 border-r border-border data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-6 py-5">
            <Dialog.Title className="eyebrow">{title}</Dialog.Title>
            <Dialog.Description className="sr-only">{description}</Dialog.Description>
            <Dialog.Close
              aria-label="Close"
              className="-mr-3 flex size-11 items-center justify-center transition-transform duration-500 hover:rotate-90"
            >
              <X className="size-5" strokeWidth={1.25} />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">{children}</div>
          {footer ? <div className="border-t border-border px-6 py-5">{footer}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
