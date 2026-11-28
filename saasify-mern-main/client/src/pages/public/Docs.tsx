// FILE: client/src/pages/public/Docs.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ArrowRight,
  Code2,
  KeyRound,
  Shield,
  Layers,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";

export default function Docs() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(id);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Nexora Architecture & Developer Guide</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Developer Documentation & API Spec
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Comprehensive guides covering multi-tenant data schemas, RBAC authorization pipelines, HTTP-only cookie token rotation, and REST endpoints.
        </p>

        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/sign-up"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Create Test Account</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/security"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <span>Security Model</span>
          </Link>
        </div>
      </section>

      {/* Docs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 sticky top-24 rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-2 text-sm font-medium">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 pl-2">
            Table of Contents
          </div>
          <a
            href="#tenancy-model"
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            1. Multi-Tenancy Architecture
          </a>
          <a
            href="#rbac-matrix"
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            2. RBAC Permissions Matrix
          </a>
          <a
            href="#auth-pipeline"
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            3. Authentication & Tokens
          </a>
          <a
            href="#api-endpoints"
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            4. REST API Reference
          </a>
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-9 space-y-12">
          {/* Section 1: Tenancy Model */}
          <section id="tenancy-model" className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  1. Multi-Tenant Architecture & Data Isolation
                </h2>
                <p className="text-xs text-slate-500">Repository-level scoping and slug routing</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              In Nexora, every client organization is designated as an independent <strong>Tenant</strong> with a globally unique slug identifier. Resource collections (e.g. <code>projects</code>, <code>memberships</code>, <code>invites</code>) store a mandatory foreign key <code>tenantId</code>.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-slate-300 relative">
              <button
                type="button"
                onClick={() =>
                  copyCode(
                    `// Express Middleware: resolveTenant\nreq.tenant = await Tenant.findOne({ slug: req.params.tenantSlug });\nif (!req.tenant) return res.status(404).json({ message: "Workspace not found" });`,
                    "sec1"
                  )
                }
                className="absolute right-3 top-3 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                {copiedSection === "sec1" ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
              <pre className="overflow-x-auto text-indigo-300">
{`// Express Middleware: resolveTenant & scope repository
const tenant = await Tenant.findOne({ slug: req.params.tenantSlug });
if (!tenant) return res.status(404).json({ message: "Workspace not found" });

// Guaranteed tenant-scoped query
const projects = await Project.find({ tenantId: tenant._id, status: "active" });`}
              </pre>
            </div>
          </section>

          {/* Section 2: RBAC Matrix */}
          <section id="rbac-matrix" className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  2. Role-Based Access Control (RBAC) Matrix
                </h2>
                <p className="text-xs text-slate-500">Platform and Tenant permission boundaries</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 font-bold uppercase">Permission Scope</th>
                    <th className="py-2.5 font-bold uppercase">Platform Admin</th>
                    <th className="py-2.5 font-bold uppercase">Tenant Admin</th>
                    <th className="py-2.5 font-bold uppercase">Member</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-3 font-semibold">Create / Delete Tenant</td>
                    <td className="py-3 text-emerald-600 font-bold">✓ Granted</td>
                    <td className="py-3 text-rose-500">✗ Denied</td>
                    <td className="py-3 text-rose-500">✗ Denied</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">View Global Audit Logs</td>
                    <td className="py-3 text-emerald-600 font-bold">✓ Granted</td>
                    <td className="py-3 text-rose-500">✗ Denied</td>
                    <td className="py-3 text-rose-500">✗ Denied</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">Invite & Manage Seats</td>
                    <td className="py-3 text-slate-400">—</td>
                    <td className="py-3 text-emerald-600 font-bold">✓ Granted</td>
                    <td className="py-3 text-rose-500">✗ Denied</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">Create & Edit Projects</td>
                    <td className="py-3 text-slate-400">—</td>
                    <td className="py-3 text-emerald-600 font-bold">✓ Granted</td>
                    <td className="py-3 text-emerald-600 font-bold">✓ Granted</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Auth & Tokens */}
          <section id="auth-pipeline" className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  3. Token Lifecycle & HTTP-Only Cookies
                </h2>
                <p className="text-xs text-slate-500">Security model resistant to XSS and token exfiltration</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Nexora never stores access tokens in <code>localStorage</code>. Access tokens are kept in memory and passed via the standard <code>Authorization: Bearer &lt;token&gt;</code> header. When the access token expires (15m), the client automatically exchanges the <code>httpOnly</code> refresh cookie with <code>/api/auth/refresh</code>.
            </p>
          </section>

          {/* Section 4: REST API Reference */}
          <section id="api-endpoints" className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  4. Core REST API Endpoints
                </h2>
                <p className="text-xs text-slate-500">Key tenant and platform routes</p>
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded">GET</span>
                  <span className="text-slate-800 dark:text-slate-200">/api/t/:tenantSlug/me</span>
                </div>
                <span className="text-slate-500">Resolve tenant & membership</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded">GET</span>
                  <span className="text-slate-800 dark:text-slate-200">/api/t/:tenantSlug/projects</span>
                </div>
                <span className="text-slate-500">Fetch tenant projects list</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 rounded">POST</span>
                  <span className="text-slate-800 dark:text-slate-200">/api/t/:tenantSlug/projects</span>
                </div>
                <span className="text-slate-500">Create new tenant project</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 rounded">POST</span>
                  <span className="text-slate-800 dark:text-slate-200">/api/t/:tenantSlug/invites</span>
                </div>
                <span className="text-slate-500">Dispatch member invite</span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
