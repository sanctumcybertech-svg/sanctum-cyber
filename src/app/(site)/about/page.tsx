import { Eye, FlaskConical, Handshake, Lightbulb, Rocket, Scale, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Card, IconBadge } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about Sanctum Cyber: our vision, mission and practical, career-focused approach to Blue Team and SOC Analyst cybersecurity training.",
  path: "/about",
});

const practical = [
  { step: "01", title: "Understand", text: "Learn the concept and why it matters to defenders, with clear explanations of how systems really work." },
  { step: "02", title: "Observe", text: "See the concept in real telemetry: packets, event logs, SIEM data and endpoint signals." },
  { step: "03", title: "Practise", text: "Complete guided exercises and investigation scenarios that mirror SOC workflows." },
  { step: "04", title: "Document", text: "Write findings, incident notes and escalations the way working analysts do." },
  { step: "05", title: "Assess", text: "Validate understanding through technical assignments and a final practical assessment." },
];

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "Honest information about what we teach and what learners can expect." },
  { icon: FlaskConical, title: "Practicality", text: "Skills learned by doing, grounded in real security operations." },
  { icon: Scale, title: "Ethics", text: "Cybersecurity knowledge used responsibly, lawfully and to protect others." },
  { icon: Lightbulb, title: "Curiosity", text: "Asking why: understanding behaviour instead of memorising answers." },
  { icon: Handshake, title: "Accessibility", text: "A clear path in for beginners, regardless of starting point." },
  { icon: Sparkles, title: "Continuous Learning", text: "Keeping pace with evolving threats, tools and techniques." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sanctum Cyber"
        title={
          <>
            Building defenders for an <span className="text-gradient">evolving threat landscape</span>
          </>
        }
        description="Sanctum Cyber is a cybersecurity-focused training and technology brand dedicated to developing practical cybersecurity knowledge and skills."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading align="left" eyebrow="Our story" title="About Sanctum Cyber" />
          <Reveal className="space-y-5 text-lg leading-relaxed text-silver/85">
            <p>
              We focus on the defensive side of cybersecurity: the Blue Team. Our training covers networking fundamentals,
              operating systems, security operations, threat detection, incident investigation and the security
              technologies used by modern SOC teams.
            </p>
            <p>
              Our goal is simple: help learners build the knowledge, practical habits and confidence they need to begin a
              career in security operations.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-navy-900/40">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card className="p-8">
              <IconBadge>
                <Eye className="h-6 w-6" />
              </IconBadge>
              <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-4 text-lg leading-relaxed text-silver/85">
                To develop skilled cybersecurity professionals who can identify, investigate and defend against evolving
                cyber threats.
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="p-8">
              <IconBadge>
                <Rocket className="h-6 w-6" />
              </IconBadge>
              <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-4 text-lg leading-relaxed text-silver/85">
                To make cybersecurity education practical, accessible and career-focused by combining strong technical
                fundamentals with hands-on security operations training.
              </p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Philosophy"
            title="Our training philosophy"
            description="Fundamentals first. Tools change; the way networks, operating systems and attackers behave changes far more slowly."
          />
          <Reveal className="space-y-4">
            {[
              "Strong technical foundations before advanced topics.",
              "Concepts explained through the lens of a defender.",
              "Hands-on work in every phase of the program.",
              "Investigation reasoning valued over tool memorisation.",
              "Clear documentation and communication as core skills.",
            ].map((t) => (
              <div key={t} className="flex gap-3 rounded-xl border border-silver/10 bg-navy-900/50 px-5 py-4">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                <span className="text-white">{t}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section className="bg-navy-900/40">
        <SectionHeading
          eyebrow="Approach"
          title="Our approach to practical learning"
          description="Every topic moves through the same cycle, so theory always turns into skill."
        />
        <ol className="grid gap-4 md:grid-cols-5">
          {practical.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.07}>
              <li className="glass relative h-full rounded-2xl p-6">
                <span className="font-mono text-3xl font-bold text-cyan/40">{p.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver/75">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow="Values" title="Our core values" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <Card>
                <IconBadge>
                  <Icon className="h-6 w-6" />
                </IconBadge>
                <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver/75">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
