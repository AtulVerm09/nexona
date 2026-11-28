// FILE: client/src/layouts/AuthLayout.tsx
import { Outlet, Link } from "react-router-dom";
import { ArrowLeft, Shield, Lock, Sparkles } from "lucide-react";
import NexoraLogo from "../components/common/NexoraLogo";
import ThemeToggle from "../components/common/ThemeToggle";

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 flex flex-col justify-between">
      {/* Top Header Bar for Auth */}
      <header className="w-full px-6 py-4 flex items-center justify-between z-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Nexora</span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Split Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Card (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-between h-full p-8 rounded-3xl bg-gradient-to-br from-indigo-900/40 via-slate-900/60 to-violet-900/40 border border-slate-200/20 dark:border-slate-800 backdrop-blur-xl relative overflow-hidden shadow-2xl">
            {/* Background glowing orb */}
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <NexoraLogo size="lg" showText showBadge badgeText="Enterprise" />

              <h2 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
                Secure multi-tenant operations, engineered for scale.
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Connect your organization to Nexora's zero-leak tenant infrastructure with role-based access control and live audit telemetry.
              </p>

              <div className="space-y-3.5 pt-4">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                    <Shield className="h-4 w-4" />
                  </div>
                  <span>Strict repository-enforced tenant isolation</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                    <Lock className="h-4 w-4" />
                  </div>
                  <span>JWT in memory + HTTP-only cookie token rotation</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Fine-grained platform & tenant role governance</span>
                </div>
              </div>
            </div>

            {/* Testimonial / Trust pill */}
            <div className="relative z-10 mt-10 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-1 text-amber-400">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p className="italic">
                "Nexora delivered complete tenant safety and instant project isolation out of the box."
              </p>
              <div className="font-semibold text-white">Cloud Engineering Lead</div>
            </div>
          </div>

          {/* Right Card (Outlet: SignIn / SignUp) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md">
              <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex justify-center mb-6 lg:hidden">
                  <NexoraLogo size="md" showText />
                </div>
                <Outlet />
              </div>

              {/* Legal Links */}
              <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400 space-x-4">
                <a href="#terms" className="hover:text-indigo-600 transition-colors">
                  Terms of Service
                </a>
                <span>•</span>
                <a href="#privacy" className="hover:text-indigo-600 transition-colors">
                  Privacy Policy
                </a>
                <span>•</span>
                <a href="#security" className="hover:text-indigo-600 transition-colors">
                  Security Docs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer spacer */}
      <footer className="w-full py-4 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Nexora Platform.
      </footer>
    </div>
  );
}
