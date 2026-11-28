// FILE: client/src/pages/tenant/SelectTenant.tsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, Globe, Loader2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore, type TenantRole } from "../../store/auth.store";
import { http } from "../../api/http";
import NexoraLogo from "../../components/common/NexoraLogo";
import ThemeToggle from "../../components/common/ThemeToggle";
import { useAuth } from "../../hooks/useAuth";

function getErrorMessage(err: unknown): { code?: string; message: string } {
  if (typeof err === "object" && err !== null) {
    const e = err as {
      message?: unknown;
      response?: { data?: { code?: unknown; message?: unknown } };
    };

    const codeRaw = e.response?.data?.code;
    const msgRaw = e.response?.data?.message;

    const code = typeof codeRaw === "string" ? codeRaw : undefined;
    const message =
      (typeof msgRaw === "string" && msgRaw.trim()) ||
      (typeof e.message === "string" && e.message.trim()) ||
      "Could not access this tenant. Check slug and membership.";

    return { code, message };
  }

  return { message: "Could not access this tenant. Check slug and membership." };
}

export default function SelectTenant() {
  const nav = useNavigate();
  const { logout } = useAuth({ bootstrap: false });

  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);

  const activeTenantSlug = useAuthStore((s) => s.activeTenantSlug);
  const setActiveTenantSlug = useAuthStore((s) => s.setActiveTenantSlug);
  const setActiveTenantRole = useAuthStore((s) => s.setActiveTenantRole);

  const [slug, setSlug] = useState(activeTenantSlug ?? "");
  const [isChecking, setIsChecking] = useState(false);

  // If platform admin, redirect to platform
  useEffect(() => {
    if (user?.platformRole === "platformAdmin") {
      nav("/platform", { replace: true });
    }
  }, [user?.platformRole, nav]);

  const canContinue = useMemo(() => {
    return slug.trim().length > 0 && !isChecking && !!accessToken;
  }, [slug, isChecking, accessToken]);

  async function fetchTenantContext(tenantSlug: string): Promise<{
    tenant: { id: string; slug: string };
    role: TenantRole;
  }> {
    const url = `/t/${tenantSlug}/me`;
    const { data } = await http.get<{
      tenant?: { id: string; slug: string };
      role?: TenantRole;
      membership?: { role?: TenantRole };
    }>(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const role = (data?.role ?? data?.membership?.role ?? null) as TenantRole | null;
    const resolvedSlug = (data?.tenant?.slug ?? tenantSlug).trim().toLowerCase();

    if (role !== "tenantAdmin" && role !== "member") {
      throw new Error("Tenant role not found for this tenant.");
    }

    return {
      tenant: { id: String(data?.tenant?.id ?? ""), slug: resolvedSlug },
      role,
    };
  }

  const onContinue = async () => {
    const cleaned = slug.trim().toLowerCase();
    if (!cleaned) return;

    if (!accessToken) {
      toast.error("You are not signed in. Please sign in again.");
      nav("/sign-in", { replace: true });
      return;
    }

    setIsChecking(true);
    try {
      const ctx = await fetchTenantContext(cleaned);
      setActiveTenantSlug(ctx.tenant.slug);
      setActiveTenantRole(ctx.role);
      localStorage.setItem("activeTenantSlug", ctx.tenant.slug);
      nav(`/t/${ctx.tenant.slug}/dashboard`);
      toast.success(`Opened tenant workspace: ${ctx.tenant.slug}`);
    } catch (err: unknown) {
      const parsed = getErrorMessage(err);
      if (parsed.code === "TENANT_NOT_FOUND") toast.error("Tenant not found. Check the workspace slug.");
      else if (parsed.code === "FORBIDDEN") toast.error("You do not have access to this tenant workspace.");
      else toast.error(parsed.message);

      setActiveTenantSlug(null);
      setActiveTenantRole(null);
      localStorage.removeItem("activeTenantSlug");
    } finally {
      setIsChecking(false);
    }
  };

  const onContinueCurrentTenant = () => {
    if (!activeTenantSlug) return;
    nav(`/t/${activeTenantSlug}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 flex flex-col justify-between p-4 sm:p-6">
      {/* Top bar */}
      <header className="mx-auto w-full max-w-4xl flex items-center justify-between">
        <NexoraLogo size="md" showText showBadge badgeText="Workspaces" asLink to="/" />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      {/* Main Card */}
      <main className="mx-auto w-full max-w-md my-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
          <div className="text-center space-y-2 mb-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25">
              <Building2 className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Select Workspace
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your organization's unique tenant slug to open your isolated console.
            </p>
          </div>

          <div className="space-y-5">
            {/* If currently connected to a tenant */}
            {activeTenantSlug && (
              <div className="rounded-2xl border border-indigo-500/20 bg-indigo-50/70 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/40 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-wider text-indigo-700 dark:text-indigo-400">
                        Current Workspace
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {activeTenantSlug}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onContinueCurrentTenant}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 hover:brightness-110 active:scale-95 transition-all"
                >
                  <span>Continue to {activeTenantSlug}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <div className="relative pt-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-indigo-200/60 dark:border-indigo-800/60" />
                  </div>
                  <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span className="bg-indigo-50/70 px-2 dark:bg-indigo-950/40">or switch slug</span>
                  </div>
                </div>
              </div>
            )}

            {/* Input field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Tenant Slug
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Globe className="h-4 w-4" />
                </div>
                <input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="acme-corp"
                  autoComplete="off"
                  disabled={isChecking}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/90 pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-950 dark:focus:border-indigo-400 dark:focus:text-white"
                />
              </div>

              {/* Live URL preview */}
              <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 pl-1">
                Workspace path:{" "}
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                  /t/{slug.trim().toLowerCase() || ":slug"}/dashboard
                </span>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="button"
              onClick={onContinue}
              disabled={!canContinue}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {isChecking ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying workspace & membership...</span>
                </>
              ) : (
                <>
                  <span>Open Workspace</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            {/* Helper card */}
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/50 p-3.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-200">Tip:</span> If you are testing, you can ask your Platform Admin for the slug, or create a new tenant workspace in the Platform Console.
            </div>
          </div>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="text-center text-xs text-slate-400">
        Nexora Multi-Tenant Cloud &bull; Secure Session
      </footer>
    </div>
  );
}
