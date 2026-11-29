import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { mainNav, PLACEHOLDER, siteConfig } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";

const courseLinks = [
  { label: "Blue Team & SOC Analyst Training", href: "/training-programs" },
  { label: "Full Syllabus", href: "/training-programs#syllabus" },
  { label: "Practical Labs", href: "/practical-labs" },
  { label: "Certificate Verification", href: "/certifications#verify" },
  { label: "Enquire / Enroll", href: "/enroll" },
];

export function Footer() {
  const { contact, social } = siteConfig;
  const socials = [
    { label: "LinkedIn", href: social.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
    { label: "WhatsApp", href: contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : "", Icon: WhatsAppIcon },
  ];

  return (
    <footer className="relative print:hidden border-t border-silver/10 bg-navy-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo withTagline />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver/70">
            Sanctum Cyber is a cybersecurity-focused training and technology brand building practical Blue Team and SOC
            Analyst skills through hands-on learning.
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-silver/15 text-silver transition hover:border-cyan/50 hover:text-cyan"
                  >
                    <Icon />
                  </a>
                ) : (
                  <span
                    title={`${label}: ${PLACEHOLDER}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-silver/10 text-silver/30"
                  >
                    <Icon />
                    <span className="sr-only">{label} {PLACEHOLDER}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Quick Links">
          {mainNav.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Courses">
          {courseLinks.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact">
          <li className="flex gap-3 text-sm text-silver/70">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
            {contact.email ? <a href={`mailto:${contact.email}`} className="hover:text-cyan">{contact.email}</a> : <span>Email: {PLACEHOLDER}</span>}
          </li>
          <li className="flex gap-3 text-sm text-silver/70">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
            {contact.phone ? <a href={`tel:${contact.phone}`} className="hover:text-cyan">{contact.phone}</a> : <span>Phone: {PLACEHOLDER}</span>}
          </li>
          <li className="flex gap-3 text-sm text-silver/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
            <span>{contact.location || `Location: ${PLACEHOLDER}`}</span>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-silver/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-xs text-silver/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved. ·{" "}
            <span className="font-mono tracking-[0.2em] text-silver/60">{siteConfig.tagline}</span>
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-cyan">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cyan">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-silver/70 transition hover:text-cyan">
        {children}
      </Link>
    </li>
  );
}
