import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms & Conditions", description: "Terms and conditions for using the Sanctum Cyber website and training services.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="28 November 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Use of content</h2>
      <p>All content on this website, including text, course outlines and design, belongs to {siteConfig.name} unless stated otherwise. You may read and share it for personal, non-commercial purposes with attribution.</p>
      <h2>Training programs</h2>
      <ul>
        <li>Course content, schedules and formats may be updated to keep material current.</li>
        <li>Fees, batch dates, refunds and enrollment conditions are confirmed in writing at the time of enrollment: [enrollment terms].</li>
        <li>Completion of a program does not guarantee employment or placement.</li>
      </ul>
      <h2>Certificates</h2>
      <p>Certificates issued by {siteConfig.name} are company-issued training certificates. They are not government-accredited or externally accredited professional certifications. {siteConfig.name} may revoke a certificate issued in error or obtained through misconduct.</p>
      <h2>Ethical use</h2>
      <p>Cybersecurity techniques taught or discussed by {siteConfig.name} must be used only lawfully and with proper authorisation. Misuse may result in removal from a program.</p>
      <h2>Liability</h2>
      <p>This website is provided &quot;as is&quot;. To the extent permitted by law, {siteConfig.name} is not liable for losses arising from use of the website or its content.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of [jurisdiction].</p>
    </LegalPage>
  );
}
