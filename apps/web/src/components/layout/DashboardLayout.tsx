import { NavLink, Outlet } from "react-router-dom";
import { Button, cn, LayoutGrid, Loader, Moon, Settings, Sun } from "@base-front/ui";
import { useTheme } from "@/context/ThemeContext";

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutGrid;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/dashboard/components", label: "Components", icon: Loader },
  { to: "/dashboard/forms", label: "Forms", icon: Settings },
];

export function DashboardLayout() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-background p-4">
        <span className="px-2 text-sm font-semibold tracking-tight">Base Front</span>

        <nav className="mt-6 flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 pt-6">
          <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {darkMode ? "Light mode" : "Dark mode"}
          </Button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
