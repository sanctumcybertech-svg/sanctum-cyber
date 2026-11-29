/**
 * Central, editable site configuration.
 *
 * Every business detail (contact info, socials, logo, signatory) lives here or in
 * environment variables. Nothing here is invented: empty values render as
 * "To be announced" placeholders until you fill them in.
 */

// Literal `process.env.NEXT_PUBLIC_*` access so values are inlined in client bundles too.
const clean = (v: string | undefined) => v?.trim() || "";

export const siteConfig = {
  name: "Sanctum Cyber",
  legalName: "Sanctum Cyber",
  tagline: "TRUST · PROTECT · DEFEND",
  description:
    "Sanctum Cyber delivers practical Blue Team and SOC Analyst training: networking fundamentals, security operations, SIEM, EDR/XDR, threat hunting and incident response.",
  url: clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",

  brand: {
    /**
     * Path (inside /public) to the OFFICIAL Sanctum Cyber logo.
     * Drop the supplied file at public/brand/ and set this, e.g. "/brand/sanctum-cyber-logo.png".
     * While empty, a plain text wordmark is shown instead (no new logo is designed).
     */
    logo: clean(process.env.NEXT_PUBLIC_LOGO_PATH),
    logoWidth: 180,
    logoHeight: 48,
  },

  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    /** WhatsApp number in international format, digits only, e.g. 919800000000 */
    whatsapp: clean(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP),
    location: clean(process.env.NEXT_PUBLIC_CONTACT_LOCATION),
  },

  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    instagram: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
  },

  certificate: {
    /** Name and title printed on certificates. Leave blank until confirmed. */
    signatoryName: clean(process.env.NEXT_PUBLIC_CERT_SIGNATORY_NAME),
    signatoryTitle: clean(process.env.NEXT_PUBLIC_CERT_SIGNATORY_TITLE),
  },
} as const;

export const PLACEHOLDER = "To be announced";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Training Programs", href: "/training-programs" },
  { label: "Courses", href: "/courses" },
  { label: "Practical Labs", href: "/practical-labs" },
  { label: "Certifications", href: "/certifications" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact" },
] as const;
