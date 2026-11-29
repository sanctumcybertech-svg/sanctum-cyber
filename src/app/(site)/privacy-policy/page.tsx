import { LegalPage } from "@/components/sections/LegalPage";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How Sanctum Cyber collects, uses and protects personal information.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="28 November 2026">
      <p>{siteConfig.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what personal information we collect through this website and how we use it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Enquiry form:</strong> full name, email address, mobile number, education or qualification, employment status, course interest, preferred learning mode and any message you provide.</li>
        <li><strong>Contact form:</strong> name, email address, subject and message.</li>
        <li><strong>Certificate records:</strong> for learners who complete a program: name, course, certificate ID and issue date.</li>
        <li><strong>Technical data:</strong> limited server logs (such as IP address and browser type) used for security and abuse prevention.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to enquiries and provide information about our training programs.</li>
        <li>To administer enrollments, training and certificates.</li>
        <li>To allow third parties to verify a certificate you have shared with them. Verification shows only the student name, course, certificate ID, issue date and status.</li>
        <li>To protect this website against spam, fraud and abuse.</li>
      </ul>
      <h2>How we protect it</h2>
      <p>Submissions are stored in a secured database that is accessible only to authorised {siteConfig.name} staff through an authenticated administration area. We do not sell your personal information or publish it.</p>
      <h2>Retention</h2>
      <p>We keep enquiry information for [retention period] unless you ask us to delete it sooner. Certificate records are retained so certificates can continue to be verified.</p>
      <h2>Your rights</h2>
      <p>You may request access to, correction of, or deletion of your personal information by contacting us at [business email]. Your rights may vary depending on applicable law, including India&apos;s Digital Personal Data Protection Act, 2023.</p>
      <h2>Contact</h2>
      <p>Questions about this policy can be sent through our contact page.</p>
    </LegalPage>
  );
}
