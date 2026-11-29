import { ArrowRight, CheckCircle2, Clock, Hourglass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { courses, plannedOfferings } from "@/content/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Courses",
  description:
    "Explore Sanctum Cyber courses, including the 3-month Blue Team & SOC Analyst Training Program for freshers, students and IT professionals.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title={
          <>
            Courses built for <span className="text-gradient">security operations</span>
          </>
        }
        description="Start with our flagship SOC Analyst program. Additional specialised courses are planned as Sanctum Cyber grows."
      />

      <Section>
        <SectionHeading align="left" eyebrow="Available now" title="Current courses" />
        <div className="grid gap-6">
          {courses.map((c) => (
            <Reveal key={c.slug}>
              <Card hover={false} className="border-cyan/30 p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <Pill tone="green">Enrolling via enquiry</Pill>
                  <Pill>
                    <Clock className="mr-1 h-3 w-3" /> {c.duration}
                  </Pill>
                  <Pill tone="silver">{c.level}</Pill>
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">{c.title}</h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-silver/80">{c.summary}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {c.phases.map((p) => (
                    <li key={p.number} className="flex items-center gap-2 text-sm text-white">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan" /> Phase {p.number}: {p.title}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/training-programs">
                    Course Details <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/training-programs#syllabus" variant="secondary">
                    View Full Syllabus
                  </ButtonLink>
                  <ButtonLink href="/enroll" variant="ghost">
                    Enroll Now
                  </ButtonLink>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-900/40">
        <SectionHeading
          eyebrow="Planned offerings"
          title="Future programs and services"
          description="These are planned offerings and are not yet available. Register your interest through the enquiry form to be notified."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {plannedOfferings.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.06}>
              <Card className="opacity-90">
                <Pill tone="amber">
                  <Hourglass className="mr-1 h-3 w-3" /> Planned
                </Pill>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{o.title}</h3>
                <p className="mt-2 text-sm text-silver/70">{o.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
