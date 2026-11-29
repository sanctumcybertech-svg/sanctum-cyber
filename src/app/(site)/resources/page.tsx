import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleBrowser } from "@/components/sections/ArticleBrowser";
import { articleCategories, articles } from "@/content/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resources & Cybersecurity Blog",
  description:
    "Cybersecurity articles on SOC operations, networking, Microsoft Sentinel, Splunk, threat intelligence, MITRE ATT&CK, threat hunting and incident response.",
  path: "/resources",
});

export default function ResourcesPage() {
  const listing = [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(({ html: _html, ...rest }) => rest);
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Cybersecurity <span className="text-gradient">knowledge base</span>
          </>
        }
        description="Practical articles for aspiring and working defenders: fundamentals, SOC workflows, SIEM queries, threat hunting and more."
      />
      <Section>
        <ArticleBrowser articles={listing} categories={articleCategories} />
      </Section>
    </>
  );
}
