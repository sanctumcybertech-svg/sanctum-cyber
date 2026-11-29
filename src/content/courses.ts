/**
 * Course catalogue. Fields marked `null` are intentionally left unset:
 * fees, batch dates and instructor details must be confirmed before publishing.
 */

export type CoursePhase = {
  number: number;
  title: string;
  summary: string;
  topics: string[];
};

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  status: "available" | "planned";
  duration: string;
  level: string;
  summary: string;
  audience: string[];
  highlights: string[];
  phases: CoursePhase[];
  /** Editable business fields: never invent these. */
  fee: string | null;
  nextBatch: string | null;
  modes: string[] | null;
  instructor: string | null;
  /** Public path to a syllabus PDF placed in /public/syllabus, or null. */
  syllabusPdf: string | null;
};

export const flagshipCourse: Course = {
  slug: "blue-team-soc-analyst",
  title: "Blue Team & SOC Analyst Training Program",
  shortTitle: "Blue Team & SOC Analyst",
  status: "available",
  duration: "3 Months",
  level: "Beginner → SOC Analyst foundations",
  summary:
    "A structured, hands-on program that takes learners from IT and networking fundamentals through SIEM, EDR/XDR, threat intelligence, threat hunting and incident response, ending with practical SOC investigations.",
  audience: ["College students", "Fresh graduates", "IT professionals", "Beginners interested in cybersecurity"],
  highlights: [
    "Networking fundamentals",
    "Windows & Linux security",
    "SIEM platforms",
    "Microsoft Sentinel",
    "Splunk",
    "EDR & XDR",
    "KQL & SPL",
    "Threat intelligence",
    "Incident response",
    "Threat hunting",
    "Practical SOC investigations",
  ],
  phases: [
    {
      number: 1,
      title: "IT and Networking Fundamentals",
      summary: "Build the foundation every analyst relies on: how systems and networks actually communicate.",
      topics: [
        "Computer fundamentals",
        "OSI model",
        "TCP/IP",
        "IP addressing and subnetting",
        "DNS and DHCP",
        "TCP and UDP",
        "Common network ports",
        "Firewalls, VPN and proxies",
        "Wireshark and Nmap fundamentals",
      ],
    },
    {
      number: 2,
      title: "Operating Systems and Cybersecurity",
      summary: "Understand the endpoints you defend and the attacks that target them.",
      topics: [
        "Windows administration",
        "Linux fundamentals",
        "Windows Event Logs",
        "Active Directory fundamentals",
        "Sysmon",
        "Cybersecurity fundamentals",
        "Malware and common attacks",
        "MITRE ATT&CK",
      ],
    },
    {
      number: 3,
      title: "SOC Fundamentals and SIEM",
      summary: "Step into the Security Operations Centre and learn to work alerts end to end.",
      topics: [
        "SOC architecture",
        "SOC Analyst L1 responsibilities",
        "Alert triage",
        "Log analysis",
        "Incident classification",
        "Microsoft Sentinel",
        "Splunk",
        "SIEM architecture",
        "Detection rules",
      ],
    },
    {
      number: 4,
      title: "EDR, XDR and Threat Intelligence",
      summary: "Investigate endpoint telemetry and enrich findings with threat intelligence.",
      topics: [
        "Microsoft Defender XDR",
        "CrowdStrike concepts",
        "Cortex XDR and XSIAM concepts",
        "IOC investigation",
        "VirusTotal",
        "IP and domain reputation",
        "Threat intelligence enrichment",
      ],
    },
    {
      number: 5,
      title: "Threat Hunting and Incident Response",
      summary: "Query data proactively, map behaviour to ATT&CK and run the response lifecycle.",
      topics: [
        "KQL",
        "SPL",
        "XQL fundamentals",
        "Threat hunting",
        "Incident investigation",
        "Malware analysis fundamentals",
        "MITRE ATT&CK mapping",
        "Incident response lifecycle",
      ],
    },
    {
      number: 6,
      title: "Practical SOC Operations",
      summary: "Apply everything to realistic scenarios and document your work like a working analyst.",
      topics: [
        "Real-world alert investigation scenarios",
        "Suspicious PowerShell investigation",
        "RDP brute-force investigation",
        "Phishing investigation",
        "Suspicious login investigation",
        "Incident reporting",
        "Escalation documentation",
        "Final practical assessment",
      ],
    },
  ],
  fee: null,
  nextBatch: null,
  modes: null,
  instructor: null,
  syllabusPdf: null,
};

/** Offerings under consideration. Always shown as "Planned", never as available. */
export const plannedOfferings = [
  { title: "Advanced SOC Analyst Training", description: "Deeper detection engineering, L2 investigation and automation." },
  { title: "Advanced Blue Team Training", description: "Hardening, detection coverage and purple-team collaboration." },
  { title: "Threat Hunting Workshops", description: "Focused, hypothesis-driven hunting sessions." },
  { title: "SIEM Training", description: "Platform-specific deep dives into SIEM deployment and content." },
  { title: "Corporate Cybersecurity Awareness", description: "Security awareness sessions for organisations and teams." },
  { title: "Cybersecurity Consulting", description: "Advisory support for security operations maturity." },
  { title: "Security Assessment Services", description: "Structured reviews of security posture and controls." },
  { title: "Technical Workshops", description: "Short, practical sessions on specific tools and techniques." },
  { title: "Internship Programs", description: "Guided practical experience for emerging analysts." },
];

export const courses: Course[] = [flagshipCourse];

export const interestedCourseOptions = [
  flagshipCourse.title,
  ...plannedOfferings.map((o) => `${o.title} (planned)`),
  "Not sure yet",
];
