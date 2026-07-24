import * as React from "react"

import { cn } from "@base-front/ui/src/lib/utils"

export interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value?: string | number
  /** Secondary text rendered below the value (e.g. "37 abiertas · ver →"). */
  sublabel?: React.ReactNode
  /** When set, the whole card becomes a navigable link to this URL. */
  href?: string
  /** Optional icon rendered to the left of the value. */
  icon?: React.ReactNode
  /**
   * Optional trend indicator rendered below the value
   * (e.g. "▲ 8% vs mes anterior"). `up` shows a green ▲, `down` a red ▼.
   */
  trend?: { dir: "up" | "down"; text: string }
}

const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({ className, label, value, sublabel, href, icon, trend, ...props }, ref) => {
    const content = (
      <>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <div className="flex items-center gap-2">
          {icon != null && (
            <span className="flex shrink-0 items-center">{icon}</span>
          )}
          {value != null && value !== "" && (
            <p className="text-2xl font-semibold">{value}</p>
          )}
        </div>
        {sublabel != null && (
          <p className="text-xs text-muted-foreground">{sublabel}</p>
        )}
        {trend != null && (
          <p
            className={cn(
              "text-xs font-medium",
              trend.dir === "up" ? "text-green-600" : "text-red-600"
            )}
          >
            {trend.dir === "up" ? "▲" : "▼"} {trend.text}
          </p>
        )}
      </>
    )

    if (href != null) {
      const { onClick, ...rest } =
        props as React.AnchorHTMLAttributes<HTMLAnchorElement>
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={cn("block", className)}
          onClick={onClick}
          {...rest}
        >
          {content}
        </a>
      )
    }

    return (
      <div ref={ref} className={cn(className)} {...props}>
        {content}
      </div>
    )
  }
)
MetricCard.displayName = "MetricCard"

export { MetricCard }
