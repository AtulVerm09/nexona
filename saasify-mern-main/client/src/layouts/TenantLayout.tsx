// FILE: client/src/layouts/TenantLayout.tsx
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  UserPlus,
  BarChart3,
  Settings,
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuthStore, type TenantRole } from "../store/auth.store";
import { http } from "../api/http";
import { API } from "../api/endpoints";
import { useAuth } from "../hooks/useAuth";
import ThemeToggle from "../components/common/ThemeToggle";
import NexoraLogo from "../components/common/NexoraLogo";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type TenantMeResponse = {
  tenant: { id: string; slug: string };
  role: TenantRole;
};

export default function TenantLayout() {
  const { tenantSlug = "" } = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const isBootstrapped = useAuthStore((s) => s.isBootstrapped);
  const { logout } = useAuth({ bootstrap: false });

  const setActiveTenantSlug = useAuthStore((s) => s.setActiveTenantSlug);
  useEffect(() => {
    if (tenantSlug) setActiveTenantSlug(tenantSlug);
  }, [tenantSlug, setActiveTenantSlug]);

  const activeTenantRole = useAuthStore((s) => s.activeTenantRole);
  const setActiveTenantRole = useAuthStore((s) => s.setActiveTenantRole);

  const tenantMeQ = useQuery({
    queryKey: ["tenantMe", tenantSlug],
    enabled: Boolean(isBootstrapped && user && tenantSlug && !activeTenantRole),
    queryFn: async () => {
      const res = await http.get<TenantMeResponse>(API.tenant.me(tenantSlug));
      return res.data;
    },
    retry: 1,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (tenantMeQ.data?.role) {
      setActiveTenantRole(tenantMeQ.data.role);
    }
  }, [tenantMeQ.data?.role, setActiveTenantRole]);

  const isTenantAdmin = activeTenantRole === "tenantAdmin";
  const isLoadingTenantPerms = tenantMeQ.isLoading && !activeTenantRole;

  const linkBase =
    "group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200";
  const linkActive =
    "bg-indigo-600 text-white shadow-md shadow-indigo-500/25 dark:bg-indigo-600 dark:text-white";
  const linkIdle =
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white";

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 antialiased dark:bg-[#070b14] dark:text-slate-100">
      <a
        href="#tenant-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 flex items-center justify-between dark:bg-[#070b14]/90 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <NexoraLogo size="sm" showText={false} asLink to="/" />
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Workspace
            </div>
            <div className="font-bold text-slate-900 truncate dark:text-white text-sm">
              {tenantSlug}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Main Content Layout with Sidebar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[270px_1fr]">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Tenant Sidebar"
              className="sticky top-6 flex flex-col h-[calc(100vh-3rem)] rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-xl p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900/80 justify-between overflow-y-auto"
            >
              <div>
                {/* Brand Header */}
                <div className="pb-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <NexoraLogo size="sm" showText showBadge badgeText="Tenant" asLink to="/" />
                </div>

                {/* Workspace Identity Card */}
                <div className="my-5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 dark:bg-slate-950/60 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                      {(tenantSlug[0] || "T").toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white text-sm truncate">
                          {tenantSlug}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold">
                          {activeTenantRole ?? (isLoadingTenantPerms ? "Loading..." : "Member")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nav Links */}
                <div className="space-y-1">
                  <NavLink
                    to={`/t/${tenantSlug}`}
                    className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                    end
                  >
                    <LayoutDashboard className="h-4 w-4 shrink-0" />
                    <span>Dashboard</span>
                  </NavLink>

                  <NavLink
                    to={`/t/${tenantSlug}/projects`}
                    className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                  >
                    <FolderKanban className="h-4 w-4 shrink-0" />
                    <span>Projects</span>
                  </NavLink>

                  {/* Tenant Admin only links */}
                  {isTenantAdmin && (
                    <>
                      <NavLink
                        to={`/t/${tenantSlug}/members`}
                        className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                      >
                        <Users className="h-4 w-4 shrink-0" />
                        <span>Team & Members</span>
                      </NavLink>

                      <NavLink
                        to={`/t/${tenantSlug}/invites`}
                        className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                      >
                        <UserPlus className="h-4 w-4 shrink-0" />
                        <span>Invite Users</span>
                      </NavLink>

                      <NavLink
                        to={`/t/${tenantSlug}/analytics`}
                        className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                      >
                        <BarChart3 className="h-4 w-4 shrink-0" />
                        <span>Tenant Analytics</span>
                      </NavLink>

                      <NavLink
                        to={`/t/${tenantSlug}/settings`}
                        className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}
                      >
                        <Settings className="h-4 w-4 shrink-0" />
                        <span>Workspace Settings</span>
                      </NavLink>
                    </>
                  )}
                </div>
              </div>

              {/* Bottom Quick Switch & Profile */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <Link
                  to="/select-tenant"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
                >
                  <ArrowLeftRight className="h-4 w-4 text-slate-400" />
                  <span>Switch Workspace</span>
                </Link>

                <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/60 dark:bg-slate-950/40 dark:border-slate-800/60">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-7 w-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs dark:bg-indigo-600">
                      {user?.email?.slice(0, 1).toUpperCase() || "U"}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {user?.email || "Signed In"}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => logout.mutate()}
                    disabled={logout.isPending}
                    title="Sign Out"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </nav>
          </aside>

          {/* Main Tenant Content */}
          <main id="tenant-main-content" className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
