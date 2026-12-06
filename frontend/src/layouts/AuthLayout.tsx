import { Link, Outlet } from "react-router-dom";
import { Layers } from "lucide-react";

import ThemeToggle from "@/components/shared/ThemeToggle";

export default function AuthLayout() {
  return (
    <div className="horizon-background relative flex min-h-screen flex-col">
      <header className="relative z-10 flex h-16 items-center justify-between px-6 sm:px-10">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Layers size={20} />
          </div>

          <span className="text-lg font-semibold tracking-tight">
            Learning Hub
          </span>
        </Link>

        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <Outlet />
      </main>

      <footer className="relative z-10 px-6 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Learning Hub. Learn beyond the ordinary.
      </footer>
    </div>
  );
}
