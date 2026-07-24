import { Card, CardContent, CardDescription, CardHeader, CardTitle, H1, Lead } from "@base-front/ui";

export function HomePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-8">
      <div>
        <H1>Overview</H1>
        <Lead>
          This page is a placeholder — replace it with your app's first real
          screen.
        </Lead>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Where to go from here</CardTitle>
          <CardDescription>
            This project ships with routing, theming, a UI kit, and
            zod-validated forms already wired up.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <code>Components</code> (sidebar) — a gallery of every component
            in <code>@base-front/ui</code>.
          </p>
          <p>
            <code>Forms</code> (sidebar) — an example form built with
            react-hook-form, zod, and the shared <code>Form</code> component.
          </p>
          <p>
            <code>lib/apiClient.ts</code> — a thin <code>fetch</code> wrapper
            pointed at <code>VITE_API_BASE_URL</code>. Wire up your own auth
            here if you need it.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
