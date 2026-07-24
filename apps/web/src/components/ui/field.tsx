import type { ComponentProps, ReactNode } from "react";
import { Label } from "@base-front/ui";

/**
 * Shared styling for the stacked-form inputs. Single-homed here so the ~dozen
 * fields across the config and create forms stop re-declaring them.
 *
 * NOTE: these intentionally keep the current neutral/dark-mode palette rather
 * than routing through the shadcn `Input` tokens — swapping to the design-system
 * input (h-10, `border-input`, focus ring) is a visual change that belongs in a
 * separate retheme, not this behaviour-preserving refactor.
 */
export const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-neutral-500 dark:border-white/20 dark:bg-neutral-700 dark:text-white dark:focus:border-white/50";

export const labelClass =
  "text-sm font-medium text-neutral-700 dark:text-white/80";

export const hintClass = "text-xs text-neutral-400 dark:text-white/40";

interface FieldProps {
  /** Ties the label to its control via `htmlFor`/`id`. */
  id: string;
  label: string;
  /** Field-level error. Wired but currently unused — enables per-field validation later. */
  error?: string;
  /** The control plus any trailing nodes (hints, warnings). */
  children: ReactNode;
}

/**
 * Label + control + error, stacked. The low-level primitive for the config form;
 * use {@link TextField} for the common single-input case.
 */
export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>
      {children}
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
}

interface TextFieldProps extends Omit<ComponentProps<"input">, "id"> {
  id: string;
  label: string;
  /** Muted helper text under the input. */
  hint?: ReactNode;
  error?: string;
}

/**
 * A labelled text input — the common case. Forwards native `<input>` props
 * (`type`, `value`, `onChange`, `required`, `placeholder`, `autoComplete`, …).
 */
export function TextField({
  id,
  label,
  hint,
  error,
  className,
  ...inputProps
}: TextFieldProps) {
  return (
    <Field id={id} label={label} error={error}>
      <input
        id={id}
        className={className ? `${inputClass} ${className}` : inputClass}
        {...inputProps}
      />
      {hint ? <p className={hintClass}>{hint}</p> : null}
    </Field>
  );
}
