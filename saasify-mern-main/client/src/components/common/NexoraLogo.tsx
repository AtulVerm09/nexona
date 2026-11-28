// FILE: client/src/components/common/NexoraLogo.tsx
import { Link } from "react-router-dom";

type NexoraLogoProps = {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  showBadge?: boolean;
  badgeText?: string;
  asLink?: boolean;
  to?: string;
  className?: string;
};

export function NexoraIcon({ size = "md", className = "" }: { size?: "sm" | "md" | "lg" | "xl"; className?: string }) {
  const sizeMap = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
    xl: "h-14 w-14",
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/25 transition-transform duration-300 hover:scale-105 ${sizeMap[size]} ${className}`}
    >
      <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 text-white overflow-hidden">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[65%] w-[65%]"
        >
          <defs>
            <linearGradient id="nexora-grad-primary" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818CF8" />
              <stop offset="0.5" stopColor="#6366F1" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="nexora-grad-accent" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Stylized interconnected N-Nexus prism */}
          <path
            d="M5 4.5V19.5L12 15L19 19.5V4.5"
            stroke="url(#nexora-grad-primary)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 4.5L19 19.5"
            stroke="url(#nexora-grad-accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#38BDF8" className="animate-pulse" />
        </svg>
      </div>
    </div>
  );
}

export default function NexoraLogo({
  size = "md",
  showText = true,
  showBadge = false,
  badgeText = "Cloud",
  asLink = false,
  to = "/",
  className = "",
}: NexoraLogoProps) {
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  const content = (
    <div className={`group inline-flex items-center gap-2.5 ${className}`}>
      <NexoraIcon size={size} />

      {showText && (
        <div className="flex items-center gap-2">
          <span
            className={`font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-indigo-200 dark:to-cyan-200 bg-clip-text text-transparent ${textSizes[size]}`}
          >
            Nexora
          </span>
          {showBadge && (
            <span className="inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50/80 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-indigo-700 shadow-sm dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link to={to} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl">
        {content}
      </Link>
    );
  }

  return content;
}
