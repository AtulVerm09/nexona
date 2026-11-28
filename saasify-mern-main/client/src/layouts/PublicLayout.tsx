// FILE: client/src/layouts/PublicLayout.tsx
import { useState } from "react";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAuthStore } from "../store/auth.store";
import Footer from "../components/Footer";
import ThemeToggle from "../components/common/ThemeToggle";
import NexoraLogo from "../components/common/NexoraLogo";

export default function PublicLayout() {
  const nav = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const isBootstrapped = useAuthStore((s) => s.isBootstrapped);
  const activeTenantSlug = useAuthStore((s) => s.activeTenantSlug);
  const { logout } = useAuth({ bootstrap: false });

  const isLoggedIn = !!user && isBootstrapped;

  const dashboardPath =
    user?.platformRole === "platformAdmin"
      ? "/platform"
      : activeTenantSlug
        ? `/t/${activeTenantSlug}`
        : "/select-tenant";

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "text-sm font-semibold transition-all px-3 py-1.5 rounded-lg",
      isActive
        ? "text-indigo-600 bg-indigo-50/80 dark:bg-indigo-500/10 dark:text-indigo-400"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60",
    ].join(" ");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-600 dark:bg-[#070b14] dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl"
      >
        Skip to main content
      </a>

      {/* Top Banner (Optional subtle announcement bar) */}
      <div className="relative z-50 border-b border-indigo-500/10 bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-cyan-500/10 px-4 py-2 text-center text-xs font-medium text-slate-700 dark:text-slate-300 backdrop-blur-sm">
        <span className="inline-flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">Nexora Cloud:</span>
          Enterprise-grade multi-tenancy, RBAC & real-time telemetry is live.
          <NavLink to="/features" className="underline font-semibold hover:text-indigo-600 dark:hover:text-indigo-300 ml-1">
            Explore architecture &rarr;
          </NavLink>
        </span>
      </div>

      {/* Main Glass Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070b14]/80">
        <nav aria-label="Main Navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Brand Logo */}
            <div className="flex items-center gap-6">
              <NexoraLogo size="md" showText showBadge badgeText="SaaS" asLink to="/" />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              <NavLink to="/features" className={navLinkClass}>
                Features
              </NavLink>
              <NavLink to="/pricing" className={navLinkClass}>
                Pricing
              </NavLink>
              <NavLink to="/docs" className={navLinkClass}>
                Documentation
              </NavLink>
              <NavLink to="/security" className={navLinkClass}>
                Security & RBAC
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </div>

            {/* Desktop CTAs & Theme Toggle */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />

              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => nav(dashboardPath)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:shadow-lg hover:shadow-indigo-500/35 hover:brightness-110 active:scale-95"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Go to Console</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => logout.mutate()}
                    disabled={logout.isPending}
                    title="Sign out"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900 active:scale-95 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <NavLink
                    to="/sign-in"
                    className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-indigo-600 hover:bg-slate-100/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60"
                  >
                    Sign in
                  </NavLink>
                  <NavLink
                    to="/sign-up"
                    className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 p-[1px] shadow-sm shadow-indigo-500/20 transition-all hover:shadow-md hover:shadow-indigo-500/30 active:scale-95"
                  >
                    <span className="inline-flex h-full w-full items-center gap-1.5 rounded-[11px] bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-transparent">
                      <span>Start Free</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </NavLink>
                </div>
              )}
            </div>

            {/* Mobile Actions & Menu Toggle */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200/80 py-4 px-2 space-y-2 dark:border-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-200">
              <NavLink
                to="/features"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Features
              </NavLink>
              <NavLink
                to="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Pricing
              </NavLink>
              <NavLink
                to="/docs"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Documentation
              </NavLink>
              <NavLink
                to="/security"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Security & RBAC
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Contact
              </NavLink>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                {isLoggedIn ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        nav(dashboardPath);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Console Dashboard</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout.mutate();
                      }}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/sign-in"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200"
                    >
                      Sign In
                    </NavLink>
                    <NavLink
                      to="/sign-up"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25"
                    >
                      Start Free Trial
                    </NavLink>
                  </>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Page Area with Ambient Glow Orbs */}
      <main id="main-content" className="relative overflow-hidden bg-slate-50 dark:bg-[#070b14] dark:text-slate-100">
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-transparent blur-3xl dark:from-violet-500/15 dark:via-indigo-500/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-48 h-[650px] w-[650px] rounded-full bg-gradient-to-tr from-cyan-500/10 via-sky-500/10 to-transparent blur-3xl dark:from-cyan-500/10 dark:via-indigo-500/10"
        />

        <div className="relative mx-auto w-full max-w-[2100px]">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}
