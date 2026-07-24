import { Card as BaseCard, cn } from "@base-front/ui";

export { CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from "@base-front/ui";

export function Card({ className, ...props }: React.ComponentPropsWithoutRef<typeof BaseCard>) {
  return (
    <BaseCard
      className={cn(
        "flex flex-col rounded-xl border-neutral-200 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:shadow-none",
        className,
      )}
      {...props}
    />
  );
}
