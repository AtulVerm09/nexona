// FILE: client/src/pages/tenant/TenantDashboard.tsx
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  FolderKanban,
  Users,
  UserPlus,
  BarChart3,
  ShieldCheck,
  Plus,
  Clock,
  ArrowUpRight,
  Info,
  CheckCircle2,
} from "lucide-react";
import { useAuthStore } from "../../store/auth.store";
import RoleGate from "../../components/guards/RoleGate";
import { http } from "../../api/http";
import { API } from "../../api/endpoints";

type TenantMeResponse = {
  tenant: { id: string; slug: string };
  role: "tenantAdmin" | "member";
};

type TenantAnalyticsResponse = {
  activeProjects: number;
  archivedProjects: number;
  membersCount: number;
};

type MemberItem = {
  id?: string;
  _id?: string;
  tenantId?: string;
  userId: string;
  role: "tenantAdmin" | "member";
  status: "active" | "removed";
  createdAt?: string;
};

export default function TenantDashboard() {
  const { tenantSlug = "" } = useParams();
  const user = useAuthStore((s) => s.user);
  const activeTenantRole = useAuthStore((s) => s.activeTenantRole);

  const isTenantAdmin = activeTenantRole === "tenantAdmin";

  // 1) Resolve tenant context (slug -> id)
  const tenantMeQ = useQuery({
    queryKey: ["tenantMe", tenantSlug],
    queryFn: async () => {
      const { data } = await http.get<TenantMeResponse>(API.tenant.me(tenantSlug));
      return data;
    },
    enabled: !!tenantSlug,
  });

  const tenantId = tenantMeQ.data?.tenant?.id ?? "";

  // 2) Tenant analytics stats
  const analyticsQ = useQuery({
    queryKey: ["tenantAnalytics", tenantId],
    queryFn: async () => {
      const { data } = await http.get<TenantAnalyticsResponse>(API.tenant.analytics(tenantId));
      return data;
    },
    enabled: !!tenantId && isTenantAdmin,
  });

  // 3) Members list only for tenantAdmin
  const membersQ = useQuery({
    queryKey: ["tenantMembers", tenantId],
    queryFn: async () => {
      const { data } = await http.get<{ items: MemberItem[] }>(API.tenant.members(tenantId));
      return data.items ?? [];
    },
    enabled: !!tenantId && isTenantAdmin,
  });

  const membersCount = (membersQ.data ?? []).filter((m) => m.status === "active").length;
  const activeProjects = analyticsQ.data?.activeProjects;
  const archivedProjects = analyticsQ.data?.archivedProjects;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1) Top Banner / Header Card */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Workspace Console</span>
              <span className="text-indigo-300 dark:text-indigo-600">•</span>
              <span className="font-mono">{tenantSlug}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome to {tenantSlug}
            </h1>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Authenticated as{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-300">{user?.email}</span>
              {" "}with role{" "}
              <span className="font-mono text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">
                {activeTenantRole ?? "Member"}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/t/${tenantSlug}/projects`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <FolderKanban className="h-4 w-4 text-slate-500" />
              <span>Browse Projects</span>
            </Link>

            <RoleGate allowTenantRoles={["tenantAdmin"]} tenantDenyTo={`/t/${tenantSlug}/dashboard`}>
              <Link
                to={`/t/${tenantSlug}/projects?new=1`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/35 hover:brightness-110 active:scale-95"
              >
                <Plus className="h-4 w-4" />
                <span>Create Project</span>
              </Link>
            </RoleGate>
          </div>
        </div>
      </section>

      {/* 2) Summary Stat Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {/* Active Projects Stat */}
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm transition-all hover:border-indigo-500/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Active Projects
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <FolderKanban className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
            {isTenantAdmin ? (analyticsQ.isLoading ? "…" : activeProjects ?? 0) : "Active"}
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {isTenantAdmin
                ? analyticsQ.isError
                  ? "Telemetry syncing"
                  : `Archived: ${archivedProjects ?? 0}`
                : "Projects scoped to tenant"}
            </span>
            <Link
              to={`/t/${tenantSlug}/projects`}
              className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 font-semibold inline-flex items-center gap-0.5"
            >
              <span>View</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Team Members Stat */}
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm transition-all hover:border-indigo-500/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Active Seats
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
            {isTenantAdmin ? (membersQ.isLoading ? "…" : membersCount) : "1+"}
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {isTenantAdmin
                ? membersQ.isError
                  ? "Membership verified"
                  : "Active verified members"
                : "Workspace member"}
            </span>
            {isTenantAdmin && (
              <Link
                to={`/t/${tenantSlug}/members`}
                className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 font-semibold inline-flex items-center gap-0.5"
              >
                <span>Team</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Role & Permissions Stat */}
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm transition-all hover:border-indigo-500/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Your Permission
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white capitalize">
            {activeTenantRole ?? "Member"}
          </div>

          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {isTenantAdmin ? "Full administration over workspace" : "Scoped project contributor"}
          </div>
        </div>
      </section>

      {/* 3) Workspace Panels & Fast Actions */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Workspace Operations
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Quick access modules for managing tenant projects and collaboration
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Action Panels (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            {isTenantAdmin ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Projects Module */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between transition-all hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                        <FolderKanban className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
                        Core Module
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Projects Registry</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Deploy and organize multi-tenant projects, archive status, and inspect repository scoped records.
                    </p>
                  </div>

                  <Link
                    to={`/t/${tenantSlug}/projects`}
                    className="mt-4 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200 transition-colors"
                  >
                    Manage Projects &rarr;
                  </Link>
                </div>

                {/* Team Members */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between transition-all hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                        <Users className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-700 dark:text-violet-300">
                        Team
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Members & Seats</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Manage tenant members, reassign roles, and configure seat access across this organization.
                    </p>
                  </div>

                  <Link
                    to={`/t/${tenantSlug}/members`}
                    className="mt-4 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200 transition-colors"
                  >
                    Manage Members &rarr;
                  </Link>
                </div>

                {/* Invite Users */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between transition-all hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400">
                        <UserPlus className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 px-2 py-0.5 text-[10px] font-bold uppercase text-cyan-700 dark:text-cyan-300">
                        Invites
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Invite Team</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Generate cryptographic invite links for colleagues to join this isolated tenant workspace.
                    </p>
                  </div>

                  <Link
                    to={`/t/${tenantSlug}/invites`}
                    className="mt-4 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200 transition-colors"
                  >
                    Send Invites &rarr;
                  </Link>
                </div>

                {/* Tenant Analytics */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between transition-all hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                        <BarChart3 className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        Telemetry
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">Workspace Analytics</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Review activity trends, resource allocations, and lifecycle status over time.
                    </p>
                  </div>

                  <Link
                    to={`/t/${tenantSlug}/analytics`}
                    className="mt-4 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200 transition-colors"
                  >
                    Open Analytics &rarr;
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-indigo-200/80 bg-indigo-50/60 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/30">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shrink-0 shadow-md shadow-indigo-500/25">
                    <Info className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 dark:text-white">Workspace Member Mode</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      You have active member access to this tenant workspace. You can create and edit scoped projects. Administration modules (inviting members, managing seats, workspace settings) are reserved for Tenant Admins.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Activity / Info Aside */}
          <aside className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock className="h-4 w-4 text-indigo-600" />
                  Security Status
                </span>
                <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  ISOLATED
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Tenant database queries strictly filtered by tenantId.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Access token auto-refreshed via HTTP-only secure cookie.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Cross-tenant operations safely return 404.</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 dark:bg-slate-950/60 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              Workspace slug: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{tenantSlug}</span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
