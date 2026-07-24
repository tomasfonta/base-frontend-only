import * as React from "react";
import { Dialog, DialogContent, DialogTrigger } from "./dialog";
import { Button } from "./button";
import { cn } from "@base-front/ui/src/lib/utils"

const SIZE: Record<NonNullable<ModalProps["size"]>, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

type ModalChildren =
  | React.ReactNode
  | ((bag: { close: () => void }) => React.ReactNode);

interface ModalBase {
  size?: "sm" | "md" | "lg";
  children: ModalChildren;
}

interface Uncontrolled extends ModalBase {
  /** Debe ser un único elemento que forwarde ref (e.g. Button del DS). */
  trigger: React.ReactNode;
  open?: never;
  onOpenChange?: never;
}

interface Controlled extends ModalBase {
  trigger?: never;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export type ModalProps = Uncontrolled | Controlled;

export function Modal({ trigger, open, onOpenChange, size = "md", children }: ModalProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);

  const isControlled = trigger === undefined;
  const resolvedOpen = isControlled ? open : internalOpen;
  const resolvedOnOpenChange: (open: boolean) => void = isControlled
    ? (onOpenChange as (open: boolean) => void)
    : setInternalOpen;

  const close = () => (resolvedOnOpenChange ?? setInternalOpen)(false);
  const resolved = typeof children === "function" ? children({ close }) : children;

  return (
    <Dialog open={resolvedOpen} onOpenChange={resolvedOnOpenChange}>
      {trigger !== undefined && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className={cn(SIZE[size], "gap-5 font-mono")} aria-describedby={undefined}>
        {resolved}
      </DialogContent>
    </Dialog>
  );
}

export interface ModalActionsProps {
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
}

export function ModalActions({
  onCancel,
  onConfirm,
  confirmLabel,
  cancelLabel = "Cancelar",
  variant = "default",
}: ModalActionsProps) {
  return (
    <div className="flex gap-3">
      <Button
        variant="ghost"
        onClick={onCancel}
        className="rounded border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 active:bg-neutral-100 dark:border-white/20 dark:text-white/70 dark:hover:bg-white/5 dark:active:bg-white/10"
      >
        {cancelLabel}
      </Button>
      <Button
        variant="ghost"
        onClick={onConfirm}
        className={cn(
          "flex-1 rounded py-3 text-sm font-bold text-white hover:text-white active:opacity-80",
          variant === "destructive"
            ? "bg-destructive hover:bg-destructive hover:opacity-90"
            : "bg-neutral-900 hover:bg-neutral-800",
        )}
      >
        {confirmLabel}
      </Button>
    </div>
  );
}
