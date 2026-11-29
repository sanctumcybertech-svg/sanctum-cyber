"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, ShieldAlert, ShieldCheck } from "lucide-react";

/**
 * Decorative SOC monitoring console for the hero. All values are illustrative
 * training-scenario data, not real metrics.
 */

const alertFeed = [
  { sev: "High", title: "Suspicious encoded PowerShell", src: "WS-FIN-014", tech: "T1059.001" },
  { sev: "Medium", title: "Multiple failed RDP logons", src: "SRV-RDP-02", tech: "T1110" },
  { sev: "High", title: "Phishing link clicked", src: "user@corp.lab", tech: "T1566.002" },
  { sev: "Low", title: "New local admin account", src: "WS-HR-007", tech: "T1136.001" },
  { sev: "Medium", title: "Impossible travel sign-in", src: "Entra ID", tech: "T1078" },
  { sev: "High", title: "LSASS memory access", src: "WS-DEV-031", tech: "T1003.001" },
];

const sevStyle: Record<string, string> = {
  High: "text-rose-300 bg-rose-400/10 border-rose-400/30",
  Medium: "text-amber-300 bg-amber-400/10 border-amber-400/30",
  Low: "text-cyan bg-cyan/10 border-cyan/30",
};

const bars = [38, 52, 44, 70, 58, 82, 64, 90, 72, 60, 78, 66, 88, 54, 69, 80];

export function SocConsole() {
  const reduce = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setOffset((o) => (o + 1) % alertFeed.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const visible = Array.from({ length: 4 }, (_, i) => alertFeed[(offset + i) % alertFeed.length]);

  return (
    <div className="relative" aria-hidden>
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-electric/30 via-cyan/10 to-transparent blur-3xl" />
      <div className="glass relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgb(8_127_199/0.55)]">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-silver/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="hidden font-mono text-[0.65rem] tracking-[0.25em] text-silver-dim sm:inline">SOC // TRAINING CONSOLE</span>
          <span className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[0.65rem] text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> LIVE SIM
          </span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[1.3fr_1fr]">
          {/* alert queue */}
          <div className="rounded-xl border border-silver/10 bg-navy-950/60 p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldAlert className="h-3.5 w-3.5 text-cyan" /> Alert Queue
              </span>
              <span className="font-mono text-[0.6rem] text-silver-dim">triage</span>
            </div>
            <ul className="space-y-2">
              {visible.map((a, i) => (
                <motion.li
                  key={`${a.title}-${offset}-${i}`}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-2 rounded-lg border border-silver/5 bg-white/[0.02] px-2.5 py-2"
                >
                  <span className={`rounded border px-1.5 py-0.5 font-mono text-[0.55rem] ${sevStyle[a.sev]}`}>{a.sev}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.7rem] text-white">{a.title}</span>
                    <span className="block truncate font-mono text-[0.6rem] text-silver-dim">
                      {a.src} · {a.tech}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            {/* event volume chart */}
            <div className="rounded-xl border border-silver/10 bg-navy-950/60 p-3">
              <span className="mb-3 flex items-center gap-2 text-xs font-semibold text-white">
                <Activity className="h-3.5 w-3.5 text-cyan" /> Event Volume
              </span>
              <div className="flex h-20 items-end gap-1">
                {bars.map((h, i) => (
                  <motion.span
                    key={i}
                    className="flex-1 rounded-sm bg-gradient-to-t from-electric/40 to-cyan"
                    initial={reduce ? false : { height: 0 }}
                    animate={reduce ? { height: `${h}%` } : { height: [`${h}%`, `${Math.max(20, (h + 27) % 100)}%`, `${h}%`] }}
                    transition={reduce ? undefined : { duration: 4, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
                  />
                ))}
              </div>
            </div>

            {/* network map */}
            <div className="relative flex-1 overflow-hidden rounded-xl border border-silver/10 bg-navy-950/60 p-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan" /> Network Map
              </span>
              <svg viewBox="0 0 200 90" className="mt-2 h-24 w-full">
                <g stroke="rgb(32 188 235 / 0.35)" strokeWidth="0.8">
                  <line x1="100" y1="45" x2="30" y2="20" />
                  <line x1="100" y1="45" x2="35" y2="72" />
                  <line x1="100" y1="45" x2="170" y2="18" />
                  <line x1="100" y1="45" x2="168" y2="70" />
                  <line x1="30" y1="20" x2="35" y2="72" />
                  <line x1="170" y1="18" x2="168" y2="70" />
                </g>
                {[
                  [30, 20],
                  [35, 72],
                  [170, 18],
                  [168, 70],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="#0d2140" stroke="#20bceb" strokeWidth="1" />
                ))}
                <circle cx="100" cy="45" r="7" fill="#087fc7" stroke="#20bceb" strokeWidth="1.2" />
                <circle cx="168" cy="70" r="4" fill="none" stroke="#fb7185" strokeWidth="1">
                  {!reduce && <animate attributeName="r" values="4;11;4" dur="2.4s" repeatCount="indefinite" />}
                  {!reduce && <animate attributeName="opacity" values="1;0;1" dur="2.4s" repeatCount="indefinite" />}
                </circle>
              </svg>
            </div>
          </div>
        </div>

        {/* terminal line */}
        <div className="border-t border-silver/10 bg-navy-950/70 px-4 py-2.5 font-mono text-[0.68rem] text-silver/80">
          <span className="text-cyan">analyst@sanctum</span>:<span className="text-electric">~</span>$ SecurityEvent | where EventID == 4625 | summarize count() by IpAddress
          <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-cyan" />
        </div>
        {!reduce && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="h-1/3 w-full animate-scan bg-gradient-to-b from-transparent via-cyan/[0.06] to-transparent" />
          </div>
        )}
      </div>
    </div>
  );
}
