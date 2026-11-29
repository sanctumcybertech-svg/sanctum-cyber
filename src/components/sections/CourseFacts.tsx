import { CalendarDays, Clock, IndianRupee, MonitorSmartphone, UserRound, BarChart3 } from "lucide-react";
import type { Course } from "@/content/courses";
import { PLACEHOLDER } from "@/content/site";

/** Key course facts. Unconfirmed business fields render as "To be announced". */
export function CourseFacts({ course }: { course: Course }) {
  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: BarChart3, label: "Level", value: course.level },
    { icon: MonitorSmartphone, label: "Learning mode", value: course.modes?.join(" / ") || PLACEHOLDER },
    { icon: CalendarDays, label: "Next batch", value: course.nextBatch || PLACEHOLDER },
    { icon: IndianRupee, label: "Course fee", value: course.fee || "Available on enquiry" },
    { icon: UserRound, label: "Instructor", value: course.instructor || PLACEHOLDER },
  ];
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label} className="glass flex items-start gap-4 rounded-xl p-5">
          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
          <div>
            <dt className="text-xs uppercase tracking-wider text-silver-dim">{label}</dt>
            <dd className="mt-1 font-semibold text-white">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
