/**
 * Practical lab catalogue for the training program.
 * These describe the guided exercises delivered during training. They are not
 * a self-service, live hosted lab environment.
 */

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Lab = {
  slug: string;
  category: string;
  title: string;
  objective: string;
  difficulty: Difficulty;
  tools: string[];
  outcomes: string[];
  exercise: string;
  phase: number;
};

export const labs: Lab[] = [
  {
    slug: "networking",
    category: "Networking Labs",
    title: "Packet Analysis & Network Discovery",
    objective: "Read real network traffic and map hosts, services and protocols on a lab network.",
    difficulty: "Beginner",
    tools: ["Wireshark", "Nmap", "tcpdump"],
    outcomes: [
      "Follow a TCP three-way handshake and stream",
      "Identify DNS, DHCP and HTTP traffic in a capture",
      "Discover hosts and open ports safely in a lab range",
      "Spot clear-text credentials and unusual ports",
    ],
    exercise:
      "Analyse a provided packet capture to reconstruct what a workstation did, then scan an isolated lab subnet and document the services you find.",
    phase: 1,
  },
  {
    slug: "windows-security",
    category: "Windows Security Labs",
    title: "Windows Event Logs & Sysmon Telemetry",
    objective: "Use Windows Security logs and Sysmon to reconstruct activity on an endpoint.",
    difficulty: "Beginner",
    tools: ["Event Viewer", "Sysmon", "PowerShell", "Active Directory Users & Computers"],
    outcomes: [
      "Interpret key Event IDs such as 4624, 4625, 4688 and 4720",
      "Correlate Sysmon process creation and network events",
      "Recognise logon types and account misuse",
      "Understand core Active Directory objects",
    ],
    exercise:
      "Investigate a set of exported logs to build a timeline of logons, new processes and account changes on a lab Windows host.",
    phase: 2,
  },
  {
    slug: "linux-security",
    category: "Linux Security Labs",
    title: "Linux Logs, Users & Processes",
    objective: "Navigate Linux confidently and investigate authentication and process activity.",
    difficulty: "Beginner",
    tools: ["Bash", "journalctl", "auth.log", "ps / ss / netstat"],
    outcomes: [
      "Use core commands for files, users and permissions",
      "Review SSH authentication logs",
      "Identify suspicious processes and listening services",
      "Check cron jobs and persistence locations",
    ],
    exercise:
      "Examine a lab Linux server after a simulated SSH brute-force and determine whether any login succeeded and what followed.",
    phase: 2,
  },
  {
    slug: "siem-investigation",
    category: "SIEM Investigation Labs",
    title: "Alert Triage in Microsoft Sentinel & Splunk",
    objective: "Triage alerts, pivot across log sources and classify incidents in a SIEM.",
    difficulty: "Intermediate",
    tools: ["Microsoft Sentinel", "Splunk", "KQL", "SPL"],
    outcomes: [
      "Work an alert from detection to disposition",
      "Pivot between identity, endpoint and network logs",
      "Distinguish true positives, false positives and benign activity",
      "Read and tune a basic detection rule",
    ],
    exercise:
      "Triage a queue of sample alerts, write queries to confirm or dismiss each one, and record your classification with evidence.",
    phase: 3,
  },
  {
    slug: "threat-hunting",
    category: "Threat Hunting Labs",
    title: "Hypothesis-Driven Hunting with KQL & SPL",
    objective: "Turn an ATT&CK technique into a hunt hypothesis and test it against log data.",
    difficulty: "Intermediate",
    tools: ["KQL", "SPL", "XQL (fundamentals)", "MITRE ATT&CK Navigator"],
    outcomes: [
      "Write a hunt hypothesis tied to an ATT&CK technique",
      "Build queries for encoded PowerShell and LOLBin abuse",
      "Use aggregation and baselining to surface outliers",
      "Document findings and propose detections",
    ],
    exercise:
      "Hunt a sample dataset for signs of suspicious PowerShell and living-off-the-land activity, then convert a confirmed finding into a detection idea.",
    phase: 5,
  },
  {
    slug: "incident-response",
    category: "Incident Response Labs",
    title: "End-to-End Incident Investigation",
    objective: "Run an incident through the response lifecycle and produce a clear report.",
    difficulty: "Advanced",
    tools: ["SIEM", "EDR console concepts", "Incident report template"],
    outcomes: [
      "Apply preparation, detection, containment, eradication and recovery",
      "Investigate RDP brute-force, phishing and suspicious logins",
      "Write escalation notes for L2 / IR teams",
      "Produce a structured incident report",
    ],
    exercise:
      "Investigate a multi-stage scenario from an initial phishing email to a suspicious login, decide on containment steps and write the final report.",
    phase: 6,
  },
  {
    slug: "threat-intelligence",
    category: "Threat Intelligence Labs",
    title: "IOC Enrichment & Reputation Analysis",
    objective: "Enrich indicators and judge how much weight to give them in an investigation.",
    difficulty: "Intermediate",
    tools: ["VirusTotal", "AbuseIPDB", "WHOIS / DNS lookups", "URL analysis tools"],
    outcomes: [
      "Enrich hashes, IPs, domains and URLs",
      "Interpret reputation scores and their limits",
      "Relate indicators to campaigns and ATT&CK techniques",
      "Record enrichment results in a case",
    ],
    exercise:
      "Take the indicators from a sample alert, enrich each one, and decide whether the evidence supports escalation.",
    phase: 4,
  },
];
