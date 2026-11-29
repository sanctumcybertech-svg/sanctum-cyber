import { Award, FileCheck2, Fingerprint, Info, ShieldCheck } from "lucide-react";
import { Card, IconBadge } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CertificateTemplate } from "@/components/certificates/CertificateTemplate";
import { VerifyCertificate } from "@/components/certificates/VerifyCertificate";
import { flagshipCourse } from "@/content/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Certifications & Certificate Verification",
  description:
    "Sanctum Cyber SOC Analyst certificate of achievement and online certificate verification for students and employers.",
  path: "/certifications",
});

const details = [
  { icon: Award, title: "Certificate of Achievement", text: "Awarded on successful completion of the program and final practical assessment." },
  { icon: Fingerprint, title: "Unique Certificate ID", text: "Every certificate carries a unique ID in the format SC-SOC-YYYY-NNNN." },
  { icon: FileCheck2, title: "Online Verification", text: "Employers can confirm authenticity instantly using the certificate ID." },
];

export default async function CertificationsPage({ searchParams }: PageProps<"/certifications">) {
  const { id } = await searchParams;
  const initialId = typeof id === "string" ? id.slice(0, 32) : "";

  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title={
          <>
            Sanctum Cyber <span className="text-gradient">SOC Analyst</span> Certificate
          </>
        }
        description="A certificate of achievement issued by Sanctum Cyber to learners who complete the Blue Team & SOC Analyst Training Program."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <CertificateTemplate
              sample
              data={{ studentName: "Student Name", courseName: flagshipCourse.title, certificateId: "SC-SOC-YYYY-NNNN", issueDate: "2026-01-01" }}
            />
          </Reveal>
          <div className="space-y-4">
            {details.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="flex gap-4">
                <IconBadge>
                  <Icon className="h-6 w-6" />
                </IconBadge>
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">{title}</h2>
                  <p className="mt-1 text-sm text-silver/75">{text}</p>
                </div>
              </Card>
            ))}
            <div className="flex gap-3 rounded-xl border border-silver/15 bg-navy-900/60 p-4 text-xs leading-relaxed text-silver/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <p>
                This is a company-issued training certificate from Sanctum Cyber. It is not a government-accredited or
                externally accredited professional certification.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="verify" className="bg-navy-900/40">
        <SectionHeading
          eyebrow="Verification"
          title="Verify a certificate"
          description="Enter the certificate ID printed on the certificate. Only certificates officially issued by Sanctum Cyber will show as valid."
        />
        <div className="glass mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-cyan" />
            <p className="text-sm text-silver/80">
              Format: <span className="font-mono text-white">SC-SOC-2026-0007</span>
            </p>
          </div>
          <VerifyCertificate initialId={initialId} />
        </div>
      </Section>
    </>
  );
}
