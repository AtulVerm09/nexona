// FILE: client/src/pages/auth/SignIn.tsx
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

function getErrorMessage(err: unknown): string {
  if (typeof err === "object" && err !== null) {
    const e = err as {
      message?: unknown;
      response?: { data?: { message?: unknown } };
    };

    const apiMsg = e.response?.data?.message;
    if (typeof apiMsg === "string" && apiMsg.trim()) return apiMsg;

    const msg = e.message;
    if (typeof msg === "string" && msg.trim()) return msg;
  }

  return "Sign in failed. Please check your credentials.";
}

export default function SignIn() {
  const nav = useNavigate();
  const loc = useLocation();

  const { login, user, isBootstrapped } = useAuth({ bootstrap: false });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const from =
    typeof (loc.state as { from?: unknown } | null)?.from === "string"
      ? (loc.state as { from?: string }).from
      : undefined;

  useEffect(() => {
    if (!isBootstrapped) return;
    if (!user) return;

    if (from && from.trim()) {
      nav(from, { replace: true });
      return;
    }

    nav("/select-tenant", { replace: true });
  }, [user, from, nav, isBootstrapped]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      await login.mutateAsync({
        email: email.trim().toLowerCase(),
        password,
      });
      toast.success("Signed in successfully!");
    } catch (err) {
      const msg = getErrorMessage(err);
      setErrorMsg(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Welcome Back
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Sign in to your Nexora workspace account
        </p>
      </div>

      {errorMsg && (
        <div className="mb-5 rounded-2xl border border-rose-500/20 bg-rose-50/80 p-3.5 text-xs text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800">
          <div className="flex items-center gap-2">
            <span className="font-bold">Error:</span>
            <span>{errorMsg}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Mail className="h-4 w-4" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/90 pl-10 pr-4 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-950 dark:focus:border-indigo-400 dark:focus:text-white"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Password
            </label>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Lock className="h-4 w-4" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/90 pl-10 pr-10 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-950 dark:focus:border-indigo-400 dark:focus:text-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={login.isPending}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/35 hover:brightness-110 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {login.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Verifying credentials...</span>
            </>
          ) : (
            <>
              <span>Sign In to Nexora</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Don't have a Nexora account?{" "}
        <Link
          to="/sign-up"
          className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 underline"
        >
          Create one now
        </Link>
      </div>
    </div>
  );
}
