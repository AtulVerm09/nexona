// FILE: client/src/pages/public/Pricing.tsx
import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  return (
    <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Hero */}
      <div className="mx-auto max-w-3xl text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Predictable Workspace Pricing</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Simple, transparent tiers for{" "}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            every scale
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Start free for prototypes and portfolio demos. Scale up seamlessly with dedicated workspace isolation, audit telemetry, and SLAs.
        </p>

        {/* Billing cycle toggle */}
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
            Annual <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid items-stretch gap-8 lg:grid-cols-3">
        {/* Free Plan */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Developer</h3>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Community
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">For building demos and personal apps</p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$0</span>
              <span className="text-xs font-semibold text-slate-500">/ forever</span>
            </div>

            <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>1 Isolated Tenant Workspace</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Core Projects Registry</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Standard RBAC (Admin & Member)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>JWT + Cookie Authentication</span>
              </li>
            </ul>
          </div>

          <Link
            to="/sign-up"
            className="mt-8 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200 transition-colors"
          >
            Start Free
          </Link>
        </div>

        {/* Pro Plan */}
        <div className="relative rounded-3xl border-2 border-indigo-600 bg-white p-8 shadow-2xl shadow-indigo-500/15 dark:bg-slate-900 flex flex-col justify-between">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
            Most Popular
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pro Workspace</h3>
              <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Recommended
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">For fast-moving engineering teams</p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                {billingCycle === "yearly" ? "$19" : "$24"}
              </span>
              <span className="text-xs font-semibold text-slate-500">/ workspace / month</span>
            </div>

            <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Unlimited Scoped Projects</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Unlimited Team Members & Invites</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Audit Logs & Telemetry Export</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Workspace Resource Analytics</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Priority Developer Support</span>
              </li>
            </ul>
          </div>

          <Link
            to="/sign-up"
            className="mt-8 block w-full text-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            Start 14-Day Free Trial
          </Link>
        </div>

        {/* Enterprise Plan */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise</h3>
              <span className="rounded-full bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-0.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                Custom
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">For multi-tenant SaaS providers</p>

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
                <span>Dedicated Database Clusters</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                <span>Enterprise SSO / SAML 2.0</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                <span>99.99% Uptime SLA Guarantee</span>
              </li>
            </ul>
          </div>

          <Link
            to="/contact"
            className="mt-8 block w-full text-center rounded-xl border border-slate-200 bg-slate-50/80 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200 transition-colors"
          >
            Contact Sales
          </Link>
        </div>
      </div>

      {/* Info Callout */}
      <div className="rounded-2xl border border-indigo-200/60 bg-indigo-50/50 p-6 text-xs text-slate-600 dark:border-indigo-900/40 dark:bg-indigo-950/20 dark:text-slate-300 flex items-center justify-between gap-4">
        <div>
          <span className="font-bold text-slate-900 dark:text-white">Need a custom on-premise deployment?</span>{" "}
          Nexora's architecture can be deployed inside your own private VPC or Kubernetes clusters.
        </div>
        <Link
          to="/contact"
          className="shrink-0 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Talk to engineering &rarr;
        </Link>
      </div>
    </div>
  );
}
