// FILE: client/src/pages/public/Features.tsx
import { Link } from "react-router-dom";
import {
  Shield,
  KeyRound,
  Lock,
  FolderKanban,
  Users,
  Activity,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type Feature = {
  title: string;
  desc: string;
  bullets: string[];
  icon: React.ReactNode;
};

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-400">
      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
      <span className="leading-6">{children}</span>
    </li>
  );
}

export default function Features() {
  const features: Feature[] = [
    {
      title: "Multi-Tenant Architecture",
      desc: "Tenant isolation baked into routing, APIs, and permission checks — so data never leaks across organizations.",
      bullets: [
        "Strict repository-level tenantId filtering",
        "Slug-based tenant routing (/t/:tenantSlug/...)",
        "Zero-existence leakage (404 instead of 403)",
      ],
      icon: <Shield className="h-5 w-5" />,
    },
    {
      title: "Tri-Tier RBAC Engine",
      desc: "Granular access rules for platform admins, tenant admins, and workspace members — enforced via UI & server.",
      bullets: [
        "Platform Admin vs Tenant Admin vs Member hierarchy",
        "RoleGate components for UI authorization",
        "Secure ProtectedRoute guards preventing unauthorized hops",
      ],
      icon: <KeyRound className="h-5 w-5" />,
    },
    {
      title: "Secure Auth & Token Rotation",
      desc: "Hardened session lifecycle: refresh cookie → access token in memory → auto session refresh on 401.",
      bullets: [
        "HTTP-only SameSite secure refresh cookie strategy",
        "Axios withCredentials automated handshake",
        "Automatic interceptor token retry flow",
      ],
      icon: <Lock className="h-5 w-5" />,
    },
    {
      title: "Projects Workspace Module",
      desc: "Tenant-scoped project operations with high-performance filtering, statuses, and archiving.",
      bullets: [
        "Active + archived project lifecycles",
        "Instant optimistic updates with TanStack Query",
        "Tenant-scoped repository isolation",
      ],
      icon: <FolderKanban className="h-5 w-5" />,
    },
    {
      title: "Seat & Invite Governance",
      desc: "Frictionless onboarding flow: dispatch email invites, configure initial roles, and revoke memberships safely.",
      bullets: [
        "Cryptographically signed invite tokens",
        "Role promotion and member revocation",
        "Tenant admin access controls",
      ],
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Immutable Audit Telemetry",
      desc: "Enterprise compliance tracking capturing every critical action with actor, target, action type, and UTC timestamps.",
      bullets: [
        "Global audit logs for platform administrators",
        "Tenant-scoped event history",
        "Structured telemetry payload schema",
      ],
      icon: <Activity className="h-5 w-5" />,
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Nexora Architectural Pillars</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Enterprise multi-tenancy without{" "}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              architectural compromise
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Every layer in Nexora is engineered from the ground up for strict data isolation, role-based safety, and predictable scaling across thousands of client workspaces.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/sign-up"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 active:scale-95"
            >
              <span>Deploy First Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span>Explore Tech Specs</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Comprehensive Platform Capabilities
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Engineered to exceed security, compliance, and developer ergonomics benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all hover:border-indigo-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    {f.icon}
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Nexora
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>

                <ul className="space-y-2.5 pt-2">
                  {f.bullets.map((b) => (
                    <Check key={b}>{b}</Check>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Production-grade spec
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
