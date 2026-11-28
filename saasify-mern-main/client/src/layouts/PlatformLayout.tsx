// FILE: client/src/layouts/PlatformLayout.tsx
import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, FileText, Lightbulb, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import NexoraLogo from "../components/common/NexoraLogo";

function linkClass({ isActive }: { isActive: boolean }) {
  return [
    "group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200",
    isActive
      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25 dark:bg-indigo-600 dark:text-white"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white",
  ].join(" ");
}

export default function PlatformLayout() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-600/5 blur-3xl dark:bg-indigo-500/10" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/5 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      <main id="main-content" className="relative mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-6 h-fit">
            <div className="rounded-3xl border border-slate-200/80 bg-white/90 shadow-xl overflow-hidden backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
              {/* Sidebar header */}
              <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800">
                <NexoraLogo size="sm" showText showBadge badgeText="Platform Admin" asLink to="/" />
              </div>

              {/* Nav */}
              <nav className="p-3 space-y-1">
                <NavLink to="/platform" end className={linkClass}>
                  <span className="inline-flex items-center gap-2.5">
                    <LayoutDashboard className="h-4 w-4 shrink-0" />
                    <span>Tenants Console</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </NavLink>

                <NavLink to="/platform/audit-logs" className={linkClass}>
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>Global Audit Logs</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </NavLink>
              </nav>

              {/* Tip card */}
              <div className="px-4 pb-4">
                <div className="rounded-2xl border border-indigo-500/20 bg-indigo-50/60 p-4 text-xs text-slate-700 dark:border-indigo-500/20 dark:bg-indigo-950/40 dark:text-slate-300">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                      <Lightbulb className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                        Zero-Leak Guarantee
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        Cross-tenant access attempts are rejected at the data repository level and logged to audit telemetry.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* User card */}
              <div className="border-t border-slate-100 p-4 dark:border-slate-800">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-sm">
                    {user?.email?.slice(0, 1)?.toUpperCase() || "A"}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                      Platform Admin
                    </div>
                    <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {user?.email || "admin@nexora.io"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main platform section */}
          <section className="min-w-0">
            <Outlet />
          </section>
        </div>
      </main>
    </div>
  );
}
