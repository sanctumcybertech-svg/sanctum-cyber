/**
 * Resources / blog articles.
 *
 * Content is trusted, authored HTML kept in source control. To publish a new
 * article, add an entry here (or move this to a CMS/database later; the page
 * components only depend on the `Article` type).
 */

export const articleCategories = [
  "Cybersecurity Fundamentals",
  "Networking",
  "SOC Operations",
  "Microsoft Sentinel",
  "Splunk",
  "Threat Intelligence",
  "MITRE ATT&CK",
  "Threat Hunting",
  "Incident Response",
  "Security News and Awareness",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string; // ISO date
  category: ArticleCategory;
  readingMinutes: number;
  tags: string[];
  html: string;
};

const TEAM = "Sanctum Cyber Team";

export const articles: Article[] = [
  {
    slug: "what-does-a-soc-analyst-l1-do",
    title: "What Does a SOC Analyst L1 Actually Do?",
    excerpt:
      "A practical look at the day-to-day work of a Level 1 SOC analyst: alert triage, investigation, documentation and escalation.",
    author: TEAM,
    publishedAt: "2026-11-28",
    category: "SOC Operations",
    readingMinutes: 6,
    tags: ["SOC", "careers", "alert triage"],
    html: `
<p>A Security Operations Centre (SOC) monitors an organisation's environment around the clock and responds to suspicious activity. The <strong>Level 1 (L1) analyst</strong> is usually the first person to look at an alert, which makes the role the foundation of the whole operation.</p>
<h2>The core loop: triage</h2>
<p>Most of an L1 analyst's day is spent working an alert queue. For every alert, the analyst answers three questions:</p>
<ul>
  <li><strong>What happened?</strong> Read the alert, the rule that fired and the raw events behind it.</li>
  <li><strong>Is it real?</strong> Gather context (user, host, process, network destination) and decide whether it is a true positive, a false positive or benign activity.</li>
  <li><strong>What next?</strong> Close it with notes, take a documented first-response action, or escalate it.</li>
</ul>
<h2>Skills that matter most</h2>
<p>Tools change between organisations, but the underlying skills transfer: understanding networking and operating systems, reading logs, writing basic SIEM queries (KQL or SPL), and recognising common attack techniques mapped in MITRE ATT&amp;CK.</p>
<h2>Documentation is part of the job</h2>
<p>A good investigation that is poorly documented is hard for anyone else to trust. Clear case notes include the evidence you looked at, the queries you ran, your conclusion and why you reached it. Escalations should give the next analyst everything they need without repeating your work.</p>
<h2>How to prepare</h2>
<p>Focus on fundamentals first, then practise realistic investigations end to end. Being able to explain <em>why</em> an alert is or is not malicious is worth more than memorising tool menus.</p>`,
  },
  {
    slug: "osi-and-tcp-ip-for-defenders",
    title: "OSI and TCP/IP for Defenders",
    excerpt:
      "Why network models matter in security operations, and how to use them to reason about alerts and packet captures.",
    author: TEAM,
    publishedAt: "2026-11-28",
    category: "Networking",
    readingMinutes: 5,
    tags: ["networking", "OSI", "TCP/IP", "Wireshark"],
    html: `
<p>Network models are not just exam material. They give defenders a shared vocabulary for <strong>where</strong> in the stack something is happening, which shapes what evidence you look for.</p>
<h2>The layers you will use most</h2>
<ul>
  <li><strong>Layer 3 (Network):</strong> IP addresses and routing. Useful for scoping which hosts talked to each other.</li>
  <li><strong>Layer 4 (Transport):</strong> TCP and UDP ports. A connection to TCP 3389 suggests RDP; UDP 53 suggests DNS.</li>
  <li><strong>Layer 7 (Application):</strong> HTTP, DNS, SMTP and other protocols where most attacker behaviour becomes visible.</li>
</ul>
<h2>TCP handshake basics</h2>
<p>A TCP session starts with <code>SYN</code>, <code>SYN-ACK</code>, <code>ACK</code>. Many half-open connections from one source to many ports is a classic sign of scanning. In Wireshark, the filter below shows only initial SYN packets:</p>
<pre><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></pre>
<h2>Applying it to alerts</h2>
<p>When an alert fires on "suspicious outbound connection", think in layers: which internal host (L3), which port and protocol (L4), and what the application data says (L7). That structure keeps investigations focused.</p>`,
  },
  {
    slug: "first-kql-queries-in-microsoft-sentinel",
    title: "Your First KQL Queries in Microsoft Sentinel",
    excerpt: "Start querying sign-in and security events with a handful of Kusto Query Language patterns.",
    author: TEAM,
    publishedAt: "2026-11-28",
    category: "Microsoft Sentinel",
    readingMinutes: 7,
    tags: ["KQL", "Sentinel", "SIEM"],
    html: `
<p>Kusto Query Language (KQL) is how you search data in Microsoft Sentinel and Microsoft Defender XDR. Queries read top to bottom: start with a table, then pipe it through operators.</p>
<h2>Filter, then shape</h2>
<pre><code>SigninLogs
| where TimeGenerated &gt; ago(1d)
| where ResultType != "0"
| project TimeGenerated, UserPrincipalName, IPAddress, ResultDescription</code></pre>
<p>This returns failed Entra ID sign-ins from the last day with just the columns you need.</p>
<h2>Summarise to find patterns</h2>
<pre><code>SigninLogs
| where TimeGenerated &gt; ago(1d) and ResultType != "0"
| summarize Failures = count() by IPAddress, UserPrincipalName
| where Failures &gt; 20
| order by Failures desc</code></pre>
<p>Aggregation is where hunting starts: many failures from one IP across one or more accounts may indicate password spraying or brute force.</p>
<h2>Windows events</h2>
<pre><code>SecurityEvent
| where EventID == 4625
| summarize count() by Account, IpAddress, bin(TimeGenerated, 1h)</code></pre>
<h2>Good habits</h2>
<ul>
  <li>Always constrain time first; it makes queries faster and results clearer.</li>
  <li>Use <code>project</code> to keep output readable.</li>
  <li>Save useful queries with comments explaining their purpose.</li>
</ul>`,
  },
  {
    slug: "using-mitre-attack-in-investigations",
    title: "Using MITRE ATT&CK in Everyday Investigations",
    excerpt: "How to map observed behaviour to ATT&CK tactics and techniques, and why it improves your reporting.",
    author: TEAM,
    publishedAt: "2026-11-28",
    category: "MITRE ATT&CK",
    readingMinutes: 5,
    tags: ["MITRE ATT&CK", "reporting", "detection"],
    html: `
<p>MITRE ATT&amp;CK is a public knowledge base of adversary behaviour, organised into <strong>tactics</strong> (the attacker's goal) and <strong>techniques</strong> (how they achieve it).</p>
<h2>From evidence to technique</h2>
<p>Suppose you see <code>powershell.exe -enc ...</code> launched by a Word document. That maps naturally to:</p>
<ul>
  <li><strong>Initial Access:</strong> Phishing (T1566)</li>
  <li><strong>Execution:</strong> User Execution (T1204) and Command and Scripting Interpreter: PowerShell (T1059.001)</li>
  <li><strong>Defense Evasion:</strong> Obfuscated Files or Information (T1027)</li>
</ul>
<h2>Why mapping helps</h2>
<ul>
  <li>It gives incident reports a consistent, widely understood structure.</li>
  <li>It highlights what to check next: what usually follows execution?</li>
  <li>It reveals gaps in detection coverage across tactics.</li>
</ul>
<h2>Keep it evidence-based</h2>
<p>Only map techniques you can support with evidence. A precise mapping of two techniques is more useful than a speculative list of ten.</p>`,
  },
  {
    slug: "recognising-phishing-emails",
    title: "Recognising Phishing Emails: A Practical Checklist",
    excerpt: "Simple, repeatable checks anyone can use to spot phishing, plus what analysts look at behind the scenes.",
    author: TEAM,
    publishedAt: "2026-11-28",
    category: "Security News and Awareness",
    readingMinutes: 4,
    tags: ["phishing", "awareness", "email security"],
    html: `
<p>Phishing remains one of the most common ways attackers gain a foothold. A few consistent checks catch most attempts.</p>
<h2>For everyone</h2>
<ul>
  <li><strong>Urgency or fear:</strong> "Your account will be closed today" is a pressure tactic.</li>
  <li><strong>Sender mismatch:</strong> the display name says one thing; the actual address says another.</li>
  <li><strong>Links:</strong> hover before clicking and read the real domain carefully.</li>
  <li><strong>Unexpected attachments:</strong> especially archives, macros or HTML files.</li>
  <li><strong>Requests for credentials or payment:</strong> verify through a separate, known channel.</li>
</ul>
<h2>What analysts check</h2>
<ul>
  <li>Email headers: <code>Return-Path</code>, <code>Received</code> chain, and SPF, DKIM and DMARC results.</li>
  <li>URL and attachment reputation through threat-intelligence sources.</li>
  <li>Whether other users received the same message, and whether anyone clicked.</li>
</ul>
<h2>Report, don't just delete</h2>
<p>Reporting suspicious messages lets the security team protect everyone else who received them.</p>`,
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
