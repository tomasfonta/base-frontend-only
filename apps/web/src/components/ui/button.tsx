import { Button as BaseButton, buttonVariants, cn } from "@base-front/ui";
import type { ButtonProps } from "@base-front/ui";

export { buttonVariants };
export type { ButtonProps };

export type ButtonIntent = "primary" | "selected" | "subtle" | "softGhost";

const intentClasses: Record<ButtonIntent, string> = {
  primary:
    "bg-neutral-900 font-semibold text-white hover:bg-neutral-800 hover:text-white active:opacity-80 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 dark:hover:text-neutral-900",
  selected:
    "bg-neutral-900 font-bold text-white hover:bg-neutral-900 hover:text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-white dark:hover:text-neutral-900",
  subtle:
    "bg-neutral-100 font-semibold text-neutral-900 hover:bg-neutral-200 hover:text-neutral-900 active:opacity-70 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700 dark:hover:text-white",
  softGhost:
    "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-600 active:opacity-70 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white/70",
};

export interface AppButtonProps extends ButtonProps {
  intent?: ButtonIntent;
}

export function Button({ className, intent, ...props }: AppButtonProps) {
  return (
    <BaseButton
      className={cn("min-h-11", intent && intentClasses[intent], className)}
      {...props}
    />
  );
}
