import { ArrowRight, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { LabGrid } from "@/components/sections/LabGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { labs } from "@/content/labs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Practical Labs",
  description:
    "Hands-on cybersecurity labs: networking, Windows and Linux security, SIEM investigation, threat hunting, incident response and threat intelligence.",
  path: "/practical-labs",
});

export default function PracticalLabsPage() {
  return (
    <>
      <PageHero
        eyebrow="Practical Labs"
        title={
          <>
            Learn by <span className="text-gradient">investigating</span>
          </>
        }
        description="Every phase of the program includes guided, hands-on exercises built around the tools and data SOC analysts work with."
      >
        <div className="flex max-w-2xl items-start gap-3 rounded-xl border border-cyan/20 bg-cyan/5 p-4 text-sm text-silver/85">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
          <p>
            These labs are delivered as guided exercises within the training program. A self-service online lab platform is
            not currently available.
          </p>
        </div>
      </PageHero>

      <Section>
        <LabGrid labs={labs} />
        <div className="mt-12 text-center">
          <ButtonLink href="/enroll" size="lg">
            Start Learning <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
