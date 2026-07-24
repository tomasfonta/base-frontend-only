import { lazy, Suspense } from "react";
import { createBrowserRouter, redirect, RouterProvider } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { HomePage } from "@/components/home/HomePage";
import { Toaster } from "@/components/ui/sonner";

const ComponentsPage = lazy(() =>
  import("@/components/components-gallery/ComponentsPage").then((m) => ({
    default: m.ComponentsPage,
  })),
);

const FormsPage = lazy(() =>
  import("@/components/forms/FormsPage").then((m) => ({ default: m.FormsPage })),
);

const router = createBrowserRouter([
  { index: true, loader: () => redirect("/dashboard") },
  {
    Component: DashboardLayout,
    children: [
      { path: "/dashboard", Component: HomePage },
      { path: "/dashboard/components", Component: ComponentsPage },
      { path: "/dashboard/forms", Component: FormsPage },
    ],
  },
]);

export function App() {
  return (
    <>
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
      <Toaster />
    </>
  );
}
