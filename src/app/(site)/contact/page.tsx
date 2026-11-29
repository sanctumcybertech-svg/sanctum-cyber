import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { PLACEHOLDER, siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Get in touch with Sanctum Cyber about cybersecurity training, SOC Analyst courses and enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact, social } = siteConfig;
  const items: { icon: ReactNode; label: string; value: string; href?: string }[] = [
    { icon: <Mail className="h-5 w-5" />, label: "Business email", value: contact.email, href: contact.email && `mailto:${contact.email}` },
    { icon: <Phone className="h-5 w-5" />, label: "Business phone", value: contact.phone, href: contact.phone && `tel:${contact.phone}` },
    { icon: <WhatsAppIcon />, label: "WhatsApp", value: contact.whatsapp && `+${contact.whatsapp}`, href: contact.whatsapp && `https://wa.me/${contact.whatsapp}` },
    { icon: <MapPin className="h-5 w-5" />, label: "Location", value: contact.location },
    { icon: <LinkedInIcon />, label: "LinkedIn", value: social.linkedin && "Sanctum Cyber on LinkedIn", href: social.linkedin },
    { icon: <InstagramIcon />, label: "Instagram", value: social.instagram && "Sanctum Cyber on Instagram", href: social.instagram },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s <span className="text-gradient">talk security</span>
          </>
        }
        description="Questions about our training, batches or anything else? Send us a message and we'll respond as soon as we can."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[22rem_1fr]">
          <ul className="space-y-4">
            {items.map((it) => (
              <li key={it.label} className="glass flex items-start gap-4 rounded-xl p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">{it.icon}</span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-silver-dim">{it.label}</p>
                  {it.value ? (
                    it.href ? (
                      <a href={it.href} className="break-words font-semibold text-white hover:text-cyan" {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {it.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-white">{it.value}</p>
                    )
                  ) : (
                    <p className="text-silver/50">{PLACEHOLDER}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="glass rounded-2xl p-6 sm:p-10">
            <h2 className="mb-8 font-display text-2xl font-bold text-white">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
