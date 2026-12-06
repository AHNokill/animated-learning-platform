import ThemeToggle from "@/components/shared/ThemeToggle";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Compass,
  LayoutDashboard,
  Plus,
  Search,
  Layers,
  Clapperboard,
} from "lucide-react";

const navigation = [
  {
    label: "Discover",
    path: "/",
    icon: Compass,
  },
  {
    label: "My Learning",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Create Course",
    path: "/create",
    icon: Plus,
  },
  {
  label: "My Animations",
  path: "/animations",
  icon: Clapperboard,
},
];

export default function AppLayout() {
  return (
    <div className="horizon-background min-h-screen text-foreground">
      <header className="glass-strong sticky top-0 z-50 border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <Layers size={20} />
            </div>

            <span className="text-lg font-semibold tracking-tight">
              Learning Hub
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
              aria-label="Search"
            >
              <Search size={19} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground shadow-lg">
              U
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}