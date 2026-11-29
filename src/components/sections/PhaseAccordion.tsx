"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { CoursePhase } from "@/content/courses";

export function PhaseAccordion({ phases }: { phases: CoursePhase[] }) {
  const [open, setOpen] = useState<number | null>(1);

  return (
    <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[1.35rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-cyan/60 before:via-electric/40 before:to-transparent sm:before:left-[1.6rem]">
      {phases.map((phase) => {
        const isOpen = open === phase.number;
        const panelId = `phase-panel-${phase.number}`;
        return (
          <li key={phase.number} className="relative pl-14 sm:pl-16">
            <span
              className={`absolute left-0 top-3 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-sm font-bold sm:h-13 sm:w-13 ${
                isOpen ? "border-cyan bg-cyan/15 text-cyan shadow-[0_0_20px_-4px_#20bceb]" : "border-silver/20 bg-navy-900 text-silver"
              }`}
            >
              {String(phase.number).padStart(2, "0")}
            </span>
            <div className={`glass rounded-2xl transition-colors ${isOpen ? "border-cyan/40" : ""}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : phase.number)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-[0.2em] text-cyan">Phase {phase.number}</span>
                    <span className="mt-1 block font-display text-lg font-semibold text-white sm:text-xl">{phase.title}</span>
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-silver transition-transform ${isOpen ? "rotate-180 text-cyan" : ""}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-silver/10 px-6 pb-6 pt-5">
                      <p className="mb-5 text-silver/80">{phase.summary}</p>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {phase.topics.map((t) => (
                          <li key={t} className="flex items-start gap-2.5 text-sm text-white">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_6px_#20bceb]" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
