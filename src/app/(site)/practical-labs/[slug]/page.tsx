import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Target, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { difficultyTone } from "@/components/sections/LabGrid";
import { labs } from "@/content/labs";
import { flagshipCourse } from "@/content/courses";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return labs.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practical-labs/[slug]">) {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) return {};
  return pageMetadata({ title: `${lab.category}: ${lab.title}`, description: lab.objective, path: `/practical-labs/${lab.slug}` });
}

export default async function LabPage({ params }: PageProps<"/practical-labs/[slug]">) {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) notFound();
  const phase = flagshipCourse.phases.find((p) => p.number === lab.phase);

  return (
    <>
      <PageHero eyebrow={lab.category} title={lab.title} description={lab.objective}>
        <div className="flex flex-wrap gap-2">
          <Pill tone={difficultyTone(lab.difficulty)}>{lab.difficulty}</Pill>
          {phase && <Pill tone="silver">Program Phase {phase.number}: {phase.title}</Pill>}
        </div>
      </PageHero>
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card hover={false} className="lg:col-span-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
              <ClipboardList className="h-5 w-5 text-cyan" /> Practical exercise
            </h2>
            <p className="mt-4 leading-relaxed text-silver/85">{lab.exercise}</p>
            <h2 className="mt-8 flex items-center gap-2 font-display text-xl font-semibold text-white">
              <Target className="h-5 w-5 text-cyan" /> What you will learn
            </h2>
            <ul className="mt-4 space-y-3">
              {lab.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-silver/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" /> {o}
                </li>
              ))}
            </ul>
          </Card>
          <Card hover={false}>
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
              <Wrench className="h-5 w-5 text-cyan" /> Tools required
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {lab.tools.map((t) => (
                <li key={t} className="rounded-lg border border-silver/15 bg-navy-950/50 px-3 py-1.5 font-mono text-xs text-white">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-silver/70">
              This lab is completed as a guided exercise within the Blue Team &amp; SOC Analyst Training Program.
            </p>
            <ButtonLink href="/enroll" className="mt-6 w-full">
              Start Learning <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Card>
        </div>
        <Link href="/practical-labs" className="mt-10 inline-flex items-center gap-2 text-sm text-silver hover:text-cyan">
          <ArrowLeft className="h-4 w-4" /> All labs
        </Link>
      </Section>
    </>
  );
}
