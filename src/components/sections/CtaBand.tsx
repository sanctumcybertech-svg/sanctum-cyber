import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = "Ready to start your cybersecurity journey?",
  text = "Send us an enquiry and we will get back to you with program details, batch information and next steps.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-electric via-[#0a96d9] to-cyan p-px">
            <div className="relative rounded-[calc(1.5rem-1px)] bg-navy-900 px-8 py-12 text-center sm:px-16">
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
                <p className="mx-auto mt-4 max-w-2xl text-silver/80">{text}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <ButtonLink href="/enroll" size="lg">
                    Enroll Now <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/contact" size="lg" variant="secondary">
                    Contact Us
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
