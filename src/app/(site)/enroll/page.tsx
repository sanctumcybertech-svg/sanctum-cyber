import { CheckCircle2, Lock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { flagshipCourse } from "@/content/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Enroll / Student Enquiry",
  description: "Send an enquiry for the Sanctum Cyber Blue Team & SOC Analyst Training Program. We'll reply with batch details and next steps.",
  path: "/enroll",
});

const steps = ["Submit your enquiry", "Our team contacts you with batch, fee and mode details", "Confirm your enrollment", "Start learning"];

export default function EnrollPage() {
  return (
    <>
      <PageHero
        eyebrow="Enroll Now"
        title={
          <>
            Start your <span className="text-gradient">SOC Analyst</span> journey
          </>
        }
        description="Tell us a little about yourself. It takes about two minutes, and we'll get back to you with everything you need to know."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="glass rounded-2xl p-6 sm:p-10">
            <h2 className="mb-8 font-display text-2xl font-bold text-white">Student enquiry form</h2>
            <EnquiryForm defaultCourse={flagshipCourse.title} />
          </div>
          <aside className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-white">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-3 text-sm text-silver/85">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan/40 font-mono text-xs text-cyan">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="glass rounded-2xl p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
                <Lock className="h-4 w-4 text-cyan" /> Your data is protected
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-silver/75">
                {["Stored securely, never published", "Visible only to authorised Sanctum Cyber staff", "Used only to respond to your enquiry"].map((t) => (
                  <li key={t} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
