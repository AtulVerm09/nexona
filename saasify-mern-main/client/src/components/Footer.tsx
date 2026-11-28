// FILE: client/src/components/Footer.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import NexoraLogo from "./common/NexoraLogo";

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    toast.success("Subscribed to Nexora product updates!");
    setEmail("");
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#070b14] dark:text-slate-200 overflow-hidden">
      {/* Decorative top gradient rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-6">
            <NexoraLogo size="lg" showText showBadge badgeText="Platform" asLink to="/" />

            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Nexora is the multi-tenant cloud operations platform empowering engineering and product organizations to manage tenant lifecycles, project workspaces, and RBAC governance with zero cross-tenant bleed.
            </p>

            {/* Live Status indicator */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>All Systems Operational</span>
              <span className="text-emerald-500/40">•</span>
              <span className="font-mono text-[11px]">99.99% SLA</span>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Subscribe to Nexora Changelog
              </h4>
              <form onSubmit={handleSubscribe} className="mt-2.5 flex max-w-md gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-600 active:scale-95 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <span>{subscribed ? "Subscribed" : "Join"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {/* Platform */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                Platform
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/features" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Workspaces
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Tenant Isolation
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Project Workflows
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Audit Telemetry
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Pricing Plans
                  </Link>
                </li>
              </ul>
            </div>

            {/* Architecture */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                Architecture
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/docs" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Multi-Tenant Model
                  </Link>
                </li>
                <li>
                  <Link to="/docs" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    MERN Foundation
                  </Link>
                </li>
                <li>
                  <Link to="/docs" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    REST API Spec
                  </Link>
                </li>
                <li>
                  <Link to="/docs" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Token Rotation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Security */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                Security & RBAC
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/security" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Zero-Leak Queries
                  </Link>
                </li>
                <li>
                  <Link to="/security" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    HTTP-Only Cookies
                  </Link>
                </li>
                <li>
                  <Link to="/security" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Role Hierarchies
                  </Link>
                </li>
                <li>
                  <Link to="/security" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Compliance Logs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                Company
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/contact" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Contact Team
                  </Link>
                </li>
                <li>
                  <a href="#github" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    GitHub Repo
                  </a>
                </li>
                <li>
                  <Link to="/sign-in" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Console Login
                  </Link>
                </li>
                <li>
                  <Link to="/sign-up" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>&copy; {year} Nexora Cloud Platform. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer">Security Whitepaper</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
