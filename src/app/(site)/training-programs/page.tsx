import { ArrowRight, Download, FileText, Printer, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CourseFacts } from "@/components/sections/CourseFacts";
import { PhaseAccordion } from "@/components/sections/PhaseAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { flagshipCourse as course } from "@/content/courses";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";

export const metadata = pageMetadata({
  title: "Blue Team & SOC Analyst Training Program",
  description:
    "3-month Blue Team & SOC Analyst training: networking, Windows & Linux security, SIEM (Microsoft Sentinel, Splunk), EDR/XDR, KQL & SPL, threat intelligence, threat hunting and incident response.",
  path: "/training-programs",
});

export default function TrainingProgramsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.summary,
          provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          timeRequired: "P3M",
          educationalLevel: "Beginner",
          teaches: course.highlights,
        }}
      />
      <PageHero
        eyebrow="Training Programs"
        title={
          <>
            Blue Team &amp; <span className="text-gradient">SOC Analyst</span> Training
          </>
        }
        description={course.summary}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/enroll" size="lg">
            Enroll Now <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="#syllabus" size="lg" variant="secondary">
            View Syllabus
          </ButtonLink>
        </div>
      </PageHero>

      <Section>
        <SectionHeading align="left" eyebrow="At a glance" title="Program overview" />
        <CourseFacts course={course} />
      </Section>

      <Section className="bg-navy-900/40">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            align="left"
            eyebrow="Who it's for"
            title="Designed for beginners and career switchers"
            description="No prior cybersecurity experience is required. Basic computer literacy and the willingness to practise consistently are what matter most."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {course.audience.map((a, i) => (
              <Reveal key={a} delay={i * 0.06}>
                <Card className="flex items-center gap-4">
                  <Users className="h-6 w-6 shrink-0 text-cyan" />
                  <span className="font-semibold text-white">{a}</span>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="syllabus">
        <SectionHeading
          eyebrow="Curriculum"
          title="Six phases, from fundamentals to SOC operations"
          description="Each phase builds on the last. Select a phase to see its topics."
        />
        <div className="mx-auto max-w-4xl">
          <PhaseAccordion phases={course.phases} />
        </div>
      </Section>

      <Section className="bg-navy-900/40">
        <Reveal>
          <div className="glass mx-auto flex max-w-4xl flex-col items-start gap-6 rounded-2xl p-8 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyan text-white">
              <FileText className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-white">Course syllabus download</h2>
              <p className="mt-1 text-sm text-silver/75">
                {course.syllabusPdf
                  ? "Download the complete syllabus as a PDF."
                  : "Open the printable syllabus and use your browser's Print → Save as PDF to keep a copy."}
              </p>
            </div>
            {course.syllabusPdf ? (
              <a href={course.syllabusPdf} download className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-electric to-cyan px-5 py-2.5 text-sm font-semibold text-white">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            ) : (
              <ButtonLink href="/training-programs/syllabus" target="_blank">
                <Printer className="h-4 w-4" /> Printable Syllabus
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Section>

      <CtaBand title="Interested in the next batch?" text="Batch dates, fees and learning modes are shared on enquiry. Send us your details and we will reach out." />
    </>
  );
}
