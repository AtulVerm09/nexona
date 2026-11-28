// FILE: client/src/pages/public/Security.tsx
import type { ReactNode } from "react";
import { ShieldCheck, Lock, Key, EyeOff, Shield } from "lucide-react";

export default function Security() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
          <ShieldCheck className="h-4 w-4" />
          <span>Security Architecture & Threat Model</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Security &amp; Tenant Isolation by Design
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Nexora is engineered with enterprise-grade defensive practices: strict database-level tenant isolation, dual-token rotation, role-based access control, and zero existence leakage.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        <SecurityCard
          icon={<Key className="h-5 w-5" />}
          title="Dual-Token Rotation & HTTP-Only Storage"
          desc="Short-lived in-memory JWT access tokens coupled with encrypted HTTP-only, SameSite refresh cookies. Tokens rotate automatically on every refresh cycle."
        />

        <SecurityCard
          icon={<Lock className="h-5 w-5" />}
          title="Strict Repository Tenant Scoping"
          desc="Every tenant-scoped query mandates tenantId at the repository layer. Cross-tenant queries are blocked before reaching the database."
        />

        <SecurityCard
          icon={<EyeOff className="h-5 w-5" />}
          title="Zero-Leakage Error Masking"
          desc="Attempts to access another workspace's resources return 404 Not Found rather than 403 Forbidden, preventing resource enumeration."
        />

        <SecurityCard
          icon={<Shield className="h-5 w-5" />}
          title="Tri-Tier RBAC & Role Enforcement"
          desc="Granular separation between platformAdmin, tenantAdmin, and member roles, validated through middleware chains and frontend UI gates."
        />
      </div>

      {/* Bottom Callout */}
      <div className="rounded-3xl border border-indigo-200/80 bg-white/90 p-8 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise Compliance Ready</h2>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Nexora conforms to modern B2B SaaS security patterns. All critical administrative actions (member creation, role modification, project deletion) are logged directly to the immutable audit telemetry system for complete observability.
        </p>
      </div>
    </div>
  );
}

function SecurityCard({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all hover:border-indigo-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>
        </div>
      </div>
    </div>
  );
}
