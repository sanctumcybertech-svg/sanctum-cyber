import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  Radar,
  ShieldHalf,
  Target,
  TerminalSquare,
  Wrench,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card, IconBadge } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SocConsole } from "@/components/sections/SocConsole";
import { CtaBand } from "@/components/sections/CtaBand";
import { flagshipCourse } from "@/content/courses";

const coreAreas = [
  {
    icon: GraduationCap,
    title: "Cybersecurity Training",
    text: "Structured learning that builds strong technical fundamentals before moving to advanced security topics.",
  },
  {
    icon: ShieldHalf,
    title: "Blue Team Operations",
    text: "Defensive security skills: monitoring, detection, investigation and response across modern environments.",
  },
  {
    icon: Radar,
    title: "SOC Analyst Development",
    text: "Practical preparation for SOC Analyst responsibilities, from alert triage to escalation and reporting.",
  },
  {
    icon: Layers,
    title: "Security Awareness & Technology",
    text: "Knowledge resources and awareness content on threats, tools and security technologies.",
  },
];

const reasons = [
  { icon: Compass, text: "Structured learning roadmap" },
  { icon: Target, text: "Beginner-to-advanced learning approach" },
  { icon: FlaskConical, text: "Practical hands-on exercises" },
  { icon: Wrench, text: "Industry-relevant security tools" },
  { icon: TerminalSquare, text: "Realistic SOC investigation scenarios" },
  { icon: ClipboardCheck, text: "Technical assignments and assessments" },
  { icon: BookOpenCheck, text: "Career-oriented learning" },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-electric/25 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cyan/15 blur-[140px]" />

        <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#20bceb]" />
              Trust · Protect · Defend
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
              BUILD YOUR FUTURE IN <span className="text-gradient">CYBERSECURITY</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver/80">
              <span className="font-semibold text-white">Learn. Practice. Defend.</span> Develop real-world cybersecurity
              skills through practical Blue Team training and professional SOC Analyst education.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/training-programs" size="lg">
                Explore Training Programs <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/enroll" size="lg" variant="secondary">
                Enroll Now
              </ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="ghost">
                Contact Us
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <SocConsole />
          </Reveal>
        </div>
      </section>

      {/* ---------------- INTRO ---------------- */}
      <Section className="border-y border-silver/10 bg-navy-900/40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading align="left" eyebrow="Who we are" title="Welcome to Sanctum Cyber" />
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-silver/85">
              Sanctum Cyber is a cybersecurity-focused training and technology brand dedicated to developing practical
              cybersecurity knowledge and skills. Our learning approach focuses on networking fundamentals, security
              operations, threat detection, incident investigation and real-world security technologies.
            </p>
            <ButtonLink href="/about" variant="ghost" className="mt-6 px-0">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </Section>

      {/* ---------------- CORE AREAS ---------------- */}
      <Section>
        <SectionHeading
          eyebrow="Our core areas"
          title="Focused on defensive cybersecurity"
          description="Everything we teach is built around how security teams detect, investigate and respond to real threats."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreAreas.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <Card>
                <IconBadge>
                  <Icon className="h-6 w-6" />
                </IconBadge>
                <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/75">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- WHY ---------------- */}
      <Section className="bg-navy-900/40">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="Why Sanctum Cyber"
            title="Why choose Sanctum Cyber?"
            description="We focus on understanding over memorisation: strong fundamentals, practical exercises and investigation habits that carry into real security work."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 0.05}>
                <li className="glass flex items-center gap-4 rounded-xl px-5 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-cyan" />
                  <span className="text-sm font-medium text-white">{text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------- FEATURED COURSE ---------------- */}
      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-cyan/25 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-8 shadow-[0_40px_100px_-40px_rgb(32_188_235/0.5)] sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/20 blur-[100px]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">Featured course</span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">{flagshipCourse.title}</h2>
                <dl className="mt-6 flex flex-wrap gap-3 text-sm">
                  <div className="rounded-lg border border-silver/15 px-3 py-2">
                    <dt className="text-xs text-silver-dim">Duration</dt>
                    <dd className="font-semibold text-white">{flagshipCourse.duration}</dd>
                  </div>
                  <div className="rounded-lg border border-silver/15 px-3 py-2">
                    <dt className="text-xs text-silver-dim">Level</dt>
                    <dd className="font-semibold text-white">{flagshipCourse.level}</dd>
                  </div>
                </dl>
                <p className="mt-6 leading-relaxed text-silver/80">{flagshipCourse.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/training-programs#syllabus">
                    View Full Syllabus <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/enroll" variant="secondary">
                    Enquire Now
                  </ButtonLink>
                </div>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {flagshipCourse.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 rounded-lg border border-silver/10 bg-navy-950/50 px-4 py-3 text-sm text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand />
    </>
  );
}
