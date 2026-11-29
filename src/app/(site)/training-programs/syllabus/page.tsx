import { flagshipCourse as course } from "@/content/courses";
import { siteConfig } from "@/content/site";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata = {
  title: "Syllabus: Blue Team & SOC Analyst Training",
  robots: { index: false },
};

/** Print-friendly syllabus (light background) for "Save as PDF". */
export default function SyllabusPrintPage() {
  return (
    <div className="bg-white py-32 text-slate-800 print:py-0">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-8 flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#087FC7]">{siteConfig.name}</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#071426]">{course.title}</h1>
            <p className="mt-2 text-sm text-slate-600">
              Duration: {course.duration} · Level: {course.level}
            </p>
          </div>
          <PrintButton />
        </div>
        <p className="mb-8 leading-relaxed">{course.summary}</p>
        {course.phases.map((p) => (
          <section key={p.number} className="mb-7 break-inside-avoid">
            <h2 className="font-display text-lg font-bold text-[#071426]">
              Phase {p.number}: {p.title}
            </h2>
            <p className="mb-2 text-sm text-slate-600">{p.summary}</p>
            <ul className="grid list-disc gap-1 pl-5 text-sm sm:grid-cols-2">
              {p.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-10 border-t border-slate-200 pt-4 text-xs text-slate-500">
          {siteConfig.name} · {siteConfig.tagline} · Syllabus content may be updated between batches.
        </p>
      </div>
    </div>
  );
}
