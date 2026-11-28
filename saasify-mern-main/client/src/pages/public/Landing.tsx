// FILE: client/src/pages/public/Landing.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Users,
  Activity,
  FolderKanban,
  Lock,
  ChevronDown,
  CheckCircle2,
  KeyRound,
} from "lucide-react";
import { useAuthStore } from "../../store/auth.store";

export default function Landing() {
  const user = useAuthStore((s) => s.user);
  const activeTenantSlug = useAuthStore((s) => s.activeTenantSlug);

  const [activeTab, setActiveTab] = useState<"tenants" | "rbac" | "audit">("tenants");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const dashboardTo =
    user?.platformRole === "platformAdmin"
      ? "/platform"
      : activeTenantSlug
        ? `/t/${activeTenantSlug}`
        : "/select-tenant";

  return (
    <div className="relative text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        {/* Subtle grid background */}
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
            {/* Announcement Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/20 bg-indigo-50/70 dark:bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 backdrop-blur-md shadow-sm transition-transform hover:scale-105 cursor-pointer">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="font-bold uppercase tracking-wider text-[11px]">Nexora 2.0</span>
              <span className="text-indigo-400 dark:text-indigo-500">•</span>
              <span>Next-Gen Multi-Tenant Cloud Architecture</span>
              <ArrowRight className="h-3.5 w-3.5 ml-0.5" />
            </div>

            {/* Main Headline with Gradient */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              The Operating System for{" "}
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Multi-Tenant SaaS
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-normal">
              Isolate workspaces with zero data bleed. Manage organizations, granular RBAC permissions, projects, and immutable audit logs — built on a hardened MERN foundation.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              {user ? (
                <Link
                  to={dashboardTo}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Open Your Console</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/sign-up"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Start Free Trial</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/docs"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800/80"
                  >
                    <span>Explore Documentation</span>
                  </Link>
                </>
              )}
            </div>

            {/* Quick stats pills */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl">
              <div className="rounded-xl border border-slate-200/70 bg-white/60 p-3 text-center dark:border-slate-800/70 dark:bg-slate-900/40 backdrop-blur-sm">
                <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">100%</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Tenant Isolation
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/70 bg-white/60 p-3 text-center dark:border-slate-800/70 dark:bg-slate-900/40 backdrop-blur-sm">
                <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">3-Tier</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  RBAC Matrix
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/70 bg-white/60 p-3 text-center dark:border-slate-800/70 dark:bg-slate-900/40 backdrop-blur-sm">
                <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">&lt;20ms</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Route Resolution
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/70 bg-white/60 p-3 text-center dark:border-slate-800/70 dark:bg-slate-900/40 backdrop-blur-sm">
                <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">JWT + Cookie</div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Token Rotation
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              LIVE INTERACTIVE DASHBOARD SHOWCASE MOCKUP
             ========================================================================= */}
          <div className="mt-14 lg:mt-20 relative max-w-6xl mx-auto">
            {/* Glow backdrop */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 opacity-25 blur-2xl dark:opacity-35" />

            <div className="relative rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0c1220] overflow-hidden">
              {/* Mockup Window Chrome */}
              <div className="flex flex-wrap items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 sm:px-6 py-3.5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <div className="ml-3 hidden sm:flex items-center gap-2 rounded-lg bg-slate-200/60 dark:bg-slate-800/80 px-3 py-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    <Lock className="h-3 w-3 text-emerald-500" />
                    <span>console.nexora.io/t/acme-corp</span>
                  </div>
                </div>

                {/* Mockup Interactive Tabs */}
                <div className="flex items-center rounded-xl bg-slate-200/60 dark:bg-slate-800 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab("tenants")}
                    className={`rounded-lg px-3 py-1 transition-all ${
                      activeTab === "tenants"
                        ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400"
                    }`}
                  >
                    Tenant Workspaces
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("rbac")}
                    className={`rounded-lg px-3 py-1 transition-all ${
                      activeTab === "rbac"
                        ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400"
                    }`}
                  >
                    RBAC Matrix
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("audit")}
                    className={`rounded-lg px-3 py-1 transition-all ${
                      activeTab === "audit"
                        ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400"
                    }`}
                  >
                    Live Audit Stream
                  </button>
                </div>
              </div>

              {/* Mockup Body Content */}
              <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                {activeTab === "tenants" && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    {/* Top KPI row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <span>Active Workspaces</span>
                          <span className="inline-flex items-center gap-1 text-emerald-600 font-mono text-[11px]">
                            +18% this month
                          </span>
                        </div>
                        <div className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">48 Organizations</div>
                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span>100% tenant-scoped data isolation</span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <span>Active Projects</span>
                          <span className="inline-flex items-center gap-1 text-indigo-600 font-mono text-[11px]">
                            Auto-synced
                          </span>
                        </div>
                        <div className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">1,284 Projects</div>
                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="h-2 w-2 rounded-full bg-indigo-500" />
                          <span>Strict repository query guards</span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <span>Security Compliance</span>
                          <span className="inline-flex items-center gap-1 text-cyan-600 font-mono text-[11px]">
                            Verified
                          </span>
                        </div>
                        <div className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">Zero Bleed</div>
                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="h-2 w-2 rounded-full bg-cyan-500" />
                          <span>Safe 404 existence masking</span>
                        </div>
                      </div>
                    </div>

                    {/* Active Tenant Workspace Items */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <span>Workspace / Slug</span>
                        <span>Role Access</span>
                        <span>Project Count</span>
                        <span>Status</span>
                      </div>

                      <div className="flex items-center justify-between py-2 text-sm">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-indigo-600/10 text-indigo-600 font-bold flex items-center justify-center text-xs dark:bg-indigo-500/20 dark:text-indigo-300">
                            AC
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">Acme Corporation</div>
                            <div className="text-xs text-slate-500 font-mono">/t/acme-corp</div>
                          </div>
                        </div>
                        <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
                          tenantAdmin
                        </span>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">24 active</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Healthy
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-2 text-sm border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-cyan-600/10 text-cyan-600 font-bold flex items-center justify-center text-xs dark:bg-cyan-500/20 dark:text-cyan-300">
                            SL
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">Starlight Labs</div>
                            <div className="text-xs text-slate-500 font-mono">/t/starlight-labs</div>
                          </div>
                        </div>
                        <span className="rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                          member
                        </span>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">12 active</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Healthy
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "rbac" && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
                        Nexora Role-Based Access Control Structure
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
                            <span className="font-bold text-sm text-slate-900 dark:text-white">Platform Admin</span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                            Global super-user controlling tenant provisioning, platform audit logs, and system quotas.
                          </p>
                          <div className="mt-3 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                            Scope: Global / Multi-Tenant
                          </div>
                        </div>

                        <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                            <span className="font-bold text-sm text-slate-900 dark:text-white">Tenant Admin</span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                            Organization owner managing workspace members, email invites, analytics, and project lifecycles.
                          </p>
                          <div className="mt-3 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                            Scope: Organization / Tenant
                          </div>
                        </div>

                        <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-cyan-600" />
                            <span className="font-bold text-sm text-slate-900 dark:text-white">Workspace Member</span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                            Individual contributor with read/write access to scoped projects, saved views, and workflows.
                          </p>
                          <div className="mt-3 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                            Scope: Projects / Scoped Resources
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "audit" && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-950 p-5 font-mono text-xs text-slate-300 space-y-2.5">
                      <div className="flex items-center justify-between text-slate-500 pb-2 border-b border-slate-800">
                        <span>TIMESTAMP (UTC)</span>
                        <span>ACTOR</span>
                        <span>ACTION EVENT</span>
                        <span>TARGET ENTITY</span>
                      </div>
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>2026-10-20 10:24:12</span>
                        <span className="text-slate-400">admin@nexora.io</span>
                        <span className="font-semibold text-white">TENANT_CREATE</span>
                        <span>slug: quantum-ai</span>
                      </div>
                      <div className="flex items-center justify-between text-indigo-400">
                        <span>2026-10-20 10:25:05</span>
                        <span className="text-slate-400">sarah@acme.com</span>
                        <span className="font-semibold text-white">INVITE_DISPATCH</span>
                        <span>user: alex@acme.com (role: member)</span>
                      </div>
                      <div className="flex items-center justify-between text-cyan-400">
                        <span>2026-10-20 10:26:40</span>
                        <span className="text-slate-400">alex@acme.com</span>
                        <span className="font-semibold text-white">PROJECT_CREATE</span>
                        <span>title: Q4 Product Launch</span>
                      </div>
                      <div className="flex items-center justify-between text-amber-400">
                        <span>2026-10-20 10:28:19</span>
                        <span className="text-slate-400">sarah@acme.com</span>
                        <span className="font-semibold text-white">AUTH_TOKEN_ROTATED</span>
                        <span>cookie: httpOnly-refreshed</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BENTO GRID OF FEATURES
         ========================================================================= */}
      <section id="features" className="py-20 md:py-28 border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#070b14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Built for production-grade multitenancy
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Nexora addresses the real-world operational challenges of multi-tenant architectures: security, isolation, developer ergonomics, and governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Bento Card 1 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Zero-Bleed Tenant Isolation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Every query at the repository layer is strictly scoped by tenant ID. Cross-tenant queries return 404 instead of 403 to prevent existence leakage.
              </p>
            </div>

            {/* Bento Card 2 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">
                <KeyRound className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Tri-Tier RBAC Engine
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Unified role hierarchy supporting platformAdmin for global infrastructure, tenantAdmin for workspace controls, and member for daily execution.
              </p>
            </div>

            {/* Bento Card 3 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-600/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300">
                <FolderKanban className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Project Workspace Operations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Create, filter, organize, update, and archive projects with role-aware mutation guards and instant optimistic state updates.
              </p>
            </div>

            {/* Bento Card 4 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Seat & Invite Management
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Invite team members via tokenized invite links, assign roles dynamically, and safely revoke access or manage membership lifecycles.
              </p>
            </div>

            {/* Bento Card 5 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Immutable Audit Telemetry
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Compliance-grade audit logs capturing every critical operation with actor identity, action type, target ID, metadata, and UTC timestamp.
              </p>
            </div>

            {/* Bento Card 6 */}
            <div className="group relative rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all hover:border-indigo-500/40 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                Hardened Token Rotation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Short-lived JWT access tokens held in memory with auto-refreshing HTTP-only secure cookies. Maximum resilience against XSS and CSRF.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PRICING PLANS
         ========================================================================= */}
      <section id="pricing" className="py-20 md:py-28 border-t border-slate-200/80 bg-slate-50/50 dark:border-slate-800/80 dark:bg-[#070b14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Scale smoothly from dev to enterprise
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Predictable pricing per workspace with zero hidden per-seat penalties.
            </p>

            {/* Billing toggle */}
            <div className="pt-4 flex items-center justify-center gap-3">
              <span className={`text-sm font-semibold ${billingCycle === "monthly" ? "text-slate-900 dark:text-white" : "text-slate-500"}`}>
                Monthly
              </span>
              <button
                type="button"
                onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
                className="relative inline-flex h-7 w-12 items-center rounded-full bg-indigo-600 transition-colors focus:outline-none"
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    billingCycle === "yearly" ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className={`text-sm font-semibold ${billingCycle === "yearly" ? "text-slate-900 dark:text-white" : "text-slate-500"}`}>
                Yearly <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Starter Plan */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900/60 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Developer</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">For testing and personal prototypes</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$0</span>
                  <span className="text-sm font-medium text-slate-500">/ workspace</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>1 Active Tenant Workspace</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Up to 10 Scoped Projects</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Basic RBAC (Admin & Member)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Community Support</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/sign-up"
                className="mt-8 block w-full text-center rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                Deploy Free
              </Link>
            </div>

            {/* Pro Plan (Featured) */}
            <div className="relative rounded-3xl border-2 border-indigo-600 bg-white p-8 shadow-xl shadow-indigo-500/10 dark:bg-slate-900 flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pro Workspace</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">For scaling engineering teams</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                    {billingCycle === "yearly" ? "$19" : "$24"}
                  </span>
                  <span className="text-sm font-medium text-slate-500">/ workspace / mo</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Unlimited Projects & Tasks</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Unlimited Team Members & Invites</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Full Audit Logs & Retention (90 Days)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Advanced Workspace Analytics</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>Priority Support</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/sign-up"
                className="mt-8 block w-full text-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-110 transition-all"
              >
                Start 14-Day Free Trial
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900/60 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">For multi-org enterprises</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">Custom</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>Unlimited Tenant Workspaces</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>Custom SAML / SSO Integration</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>Dedicated Cluster Isolation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>99.99% Uptime SLA Guarantee</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>Dedicated Solutions Architect</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/contact"
                className="mt-8 block w-full text-center rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                Contact Enterprise Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQ ACCORDION
         ========================================================================= */}
      <section className="py-20 md:py-28 border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#070b14]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Everything you need to know about Nexora
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How does Nexora guarantee zero data leakage between tenants?",
                a: "Tenant isolation is enforced in every backend layer: Express route guards extract and validate the tenant slug, while the data repository layer mandates a tenantId filter on all operations. Attempts to access another tenant's resources return 404 to avoid disclosing whether resource IDs exist.",
              },
              {
                q: "How are authentication tokens handled and refreshed?",
                a: "Nexora uses a secure dual-token model. Short-lived JWT access tokens reside in client memory (preventing disk/localStorage theft), while long-lived refresh tokens are stored in HTTP-only, SameSite secure cookies. Access tokens rotate seamlessly in the background without user interruption.",
              },
              {
                q: "Can a user belong to multiple tenants simultaneously?",
                a: "Yes. Nexora decouples user identity from tenant membership. A single authenticated account can be an admin in Workspace A and a standard member in Workspace B, switching seamlessly via the tenant picker.",
              },
              {
                q: "Can I host Nexora on my own infrastructure?",
                a: "Yes! Nexora is built on standard MERN architecture (Node.js, Express, MongoDB, React, Vite) and can be containerized with Docker or deployed to platforms like Render, AWS ECS, GCP Cloud Run, or Kubernetes.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                      openFaq === idx ? "rotate-180 text-indigo-600" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL HIGH-CONVERSION CTA BANNER
         ========================================================================= */}
      <section className="relative py-20 overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-cyan-500/10 dark:from-violet-600/20 dark:via-indigo-600/20 dark:to-cyan-500/20" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Ready to experience the next generation of{" "}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              multi-tenant SaaS?
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Deploy your first workspace in seconds with enterprise RBAC and audit-ready isolation out of the box.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/sign-up"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:brightness-110 active:scale-95 transition-all"
            >
              <span>Get Started with Nexora</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 transition-colors"
            >
              <span>Learn About Features</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
