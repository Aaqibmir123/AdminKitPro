"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CircleHelp,
  LayoutGrid,
  LogOut,
  Menu,
  MoonStar,
  PanelLeftClose,
  Search,
  Settings2,
  SunMedium,
  UserRound,
  UsersRound,
  Plus,
  Grid2x2,
  Sparkles,
} from "lucide-react";
import { clearAdminSession } from "@/utils/adminSession";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/users", label: "Users", icon: UsersRound },
  { href: "/settings", label: "Settings", icon: Settings2 },
  { href: "/profile", label: "Profile", icon: UserRound },
] as const;

type AdminShellProps = {
  title?: string;
  subtitle?: string;
  searchPlaceholder?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AdminShell({ title, subtitle, searchPlaceholder = "Search data, projects...", actions, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    clearAdminSession();
    router.replace("/login");
  };

  return (
    <div className={`admin-shell ${mobileOpen ? "admin-shell-mobile-open" : ""}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-mark">
            <Sparkles size={18} strokeWidth={2.4} />
          </div>
          <div>
            <div className="brand-title">AdminKit Pro</div>
            <div className="brand-subtitle">Enterprise SaaS</div>
          </div>
        </div>

        <button type="button" className="primary-cta">
          <Plus size={18} strokeWidth={2.4} />
          <span>New Project</span>
        </button>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={`nav-link ${active ? "nav-link-active" : ""}`}>
                <Icon size={20} strokeWidth={2} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-foot">
          <a href="#" className="sidebar-foot-link">
            <CircleHelp size={18} />
            <span>Help Center</span>
          </a>
          <button type="button" className="sidebar-foot-link button-reset" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />

      <main className="main-shell">
        <header className="topbar">
            <div className="topbar-left">
              <button type="button" className="icon-button mobile-toggle" onClick={() => setMobileOpen((current) => !current)} aria-label="Toggle navigation">
              {mobileOpen ? <PanelLeftClose size={18} /> : <Menu size={18} />}
            </button>
            <div className="search-field">
              <Search size={18} />
              <input type="text" placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
            </div>
            <div className="topbar-links">
              <a href="#" className="topbar-link">
                Feedback
              </a>
              <a href="#" className="topbar-link">
                Documentation
              </a>
            </div>
          </div>

          <div className="topbar-right">
            <button type="button" className="topbar-pill topbar-upgrade">
              Upgrade
            </button>
            <button type="button" className="icon-button" aria-label="Notifications">
              <Bell size={18} />
              <span className="notification-dot" />
            </button>
            <button type="button" className="icon-button" aria-label="Applications">
              <Grid2x2 size={18} />
            </button>
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "light" ? <MoonStar size={18} /> : <SunMedium size={18} />}
            </button>
            <div className="profile-chip">
              <div className="profile-chip-avatar">AT</div>
            </div>
          </div>
        </header>

        <section className="content-shell">
          {(title || subtitle) && (
            <div className="page-header">
              <div>
                {title ? <h1>{title}</h1> : null}
                {subtitle ? <p>{subtitle}</p> : null}
              </div>
              {actions ? <div className="table-toolbar">{actions}</div> : null}
            </div>
          )}
          {children}
        </section>
      </main>
    </div>
  );
}
