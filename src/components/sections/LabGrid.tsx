import { ArrowRight, Wrench } from "lucide-react";
import Link from "next/link";
import { Card, Pill } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import type { Difficulty, Lab } from "@/content/labs";

export function difficultyTone(d: Difficulty) {
  return d === "Beginner" ? "green" : d === "Intermediate" ? "amber" : "red";
}

export function LabGrid({ labs }: { labs: Lab[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {labs.map((lab, i) => (
        <Reveal key={lab.slug} delay={(i % 3) * 0.06}>
          <Card className="flex flex-col">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-cyan">{lab.category}</span>
              <Pill tone={difficultyTone(lab.difficulty)}>{lab.difficulty}</Pill>
            </div>
            <h3 className="font-display text-xl font-semibold text-white">{lab.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-silver/75">
              <span className="font-semibold text-silver">Objective: </span>
              {lab.objective}
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs text-silver/70">
              <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
              <span>{lab.tools.join(" · ")}</span>
            </div>
            <div className="mt-auto pt-6">
              <Link
                href={`/practical-labs/${lab.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan transition hover:gap-3"
                aria-label={`View lab: ${lab.title}`}
              >
                View Lab <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
