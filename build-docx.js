const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, BorderStyle, TabStopType,
} = require("docx");

const FONT = "Aptos";
const INK = "0F172A", BODY = "334155", MUTED = "64748B", ACCENT = "0E7490";
const CONTENT_W = 12240 - 2 * 1080; // letter width minus 0.75in margins

const run = (text, o = {}) => new TextRun({ text, font: FONT, color: BODY, size: 21, ...o });

const sectionHead = (text) => new Paragraph({
  spacing: { before: 280, after: 100 },
  keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "E2E8F0", space: 4 } },
  children: [run(text.toUpperCase(), { bold: true, color: ACCENT, size: 18, characterSpacing: 30 })],
});

const bullet = (text) => new Paragraph({
  numbering: { reference: "dots", level: 0 },
  spacing: { before: 30, after: 30, line: 276 },
  children: [run(text)],
});

const groupLabel = (text) => new Paragraph({
  spacing: { before: 120, after: 30 }, keepNext: true,
  children: [run(text, { bold: true, color: INK, size: 20 })],
});

const jobHead = (title, org, dates) => new Paragraph({
  spacing: { before: 220, after: 0 }, keepNext: true,
  tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
  children: [
    run(title, { bold: true, color: INK, size: 23 }),
    run(`  ·  ${org}`, { color: BODY, size: 23 }),
    run(`\t${dates}`, { color: MUTED, size: 19 }),
  ],
});

const meta = (text) => new Paragraph({
  spacing: { before: 0, after: 60 }, keepNext: true,
  children: [run(text, { color: MUTED, size: 19 })],
});

const skillLine = (label, items) => new Paragraph({
  spacing: { before: 40, after: 40, line: 276 },
  children: [run(`${label}:  `, { bold: true, color: INK }), run(items)],
});

const twoLine = (bold, rest) => new Paragraph({
  spacing: { before: 60, after: 40, line: 264 },
  children: [run(bold, { bold: true, color: INK }), run(`  ${rest}`, { color: MUTED, size: 20 })],
});

const link = (text, href) => new ExternalHyperlink({
  link: href, children: [run(text, { color: ACCENT, size: 19 })],
});
const sep = () => run("   |   ", { color: "CBD5E1", size: 19 });

const children = [
  new Paragraph({
    spacing: { after: 40 },
    children: [run("Phill Moore", { bold: true, color: INK, size: 52 })],
  }),
  new Paragraph({
    spacing: { after: 20 },
    children: [run("Development Manager & Engineering Leader", { color: ACCENT, size: 25, bold: true })],
  }),
  new Paragraph({
    spacing: { after: 100 },
    children: [run("AI-Driven Development · .NET · Azure · GitHub Actions · SOC 2", { color: MUTED, size: 20 })],
  }),
  new Paragraph({
    spacing: { after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: ACCENT, space: 8 } },
    children: [
      run("Hillsboro, MO · Remote", { size: 19 }), sep(),
      
      link("phillipmoore@gmail.com", "mailto:phillipmoore@gmail.com"),
      new TextRun({ break: 1 }),
      link("linkedin.com/in/phillip-moore-8598646", "https://www.linkedin.com/in/phillip-moore-8598646/"), sep(),
      link("djengineerllc.github.io/resume", "https://djengineerllc.github.io/resume/"),
    ],
  }),

  sectionHead("Summary"),
  new Paragraph({
    spacing: { after: 40, line: 288 },
    children: [run("Engineering leader with 20+ years in software development and managing technical teams since 2017. I lead Vision, an enterprise lending and credit platform at Constellation Financial Software, which serves 50+ clients and supports the top three US credit bureaus. I manage 9 engineers across the US, Pakistan, and India. I build AI-assisted development workflows in which agents work tickets with human review. My work runs under WCAG/AODA, SOC 2, and privacy regulations including GDPR, CPPA/CPRA, and Dodd-Frank. I'm hands-on in .NET, Azure, and CI/CD, and I can explain technical and compliance risk to non-technical leaders.")],
  }),

  sectionHead("Experience"),
  jobHead("Development Manager", "Constellation Financial Software (Vision)", "Jul 2017 to present"),
  meta("Remote"),
  groupLabel("Platform and team leadership"),
  bullet("Lead engineering for Vision, serving 50+ clients and integrating with TransUnion, Equifax, Experian, Dun & Bradstreet, and Liquid Credit for commercial and consumer lending in the US and Canada"),
  bullet("Manage 9 engineers across the US, Pakistan, and India, including planning, delivery tracking, hiring, and onboarding"),
  bullet("Lead the .NET modernization of the Vision platform, moving legacy code to .NET Core MVC in phased releases"),
  groupLabel("AI-driven development"),
  bullet("Built the Vision AI Software Factory, where AI agents complete development tickets with human review; shared the approach as an internal use case"),
  bullet("Designed a spec-driven SDLC workflow that generates specs from work items, implements them with AI coding tools, and loops status back to the tracker"),
  groupLabel("DevOps and Azure"),
  bullet("Migrated source control from TFS to Git, moved repositories into GitHub, and converted Azure DevOps pipelines to GitHub Actions workflows"),
  bullet("Built CI/CD pipelines with automated static and dynamic security scanning, unit testing, and environment promotion"),
  bullet("Led the move of work tracking from Azure DevOps to Jira"),
  bullet("Set up and manage the Microsoft Entra ID tenant and application registrations, and run IIS servers on Azure VMs behind NGINX reverse proxies on Ubuntu"),
  groupLabel("Security and compliance"),
  bullet("Served as Security Officer: ran annual SOC 2 Type I and Type II audits with KirkpatrickPrice using Online Audit Manager"),
  bullet("Managed PCI vulnerability scanning, penetration testing, policy and procedure documentation, incident response and disaster recovery testing, and vulnerability remediation"),

  jobHead("Senior Software Engineer", "Blackhawk (Hawk Incentives)", "Aug 2016 to Jul 2017"),
  meta("Fenton, MO"),
  bullet("Supported PCI audits and built internal tools for the business team"),
  bullet("Helped move the production environment from a data center to AWS"),
  bullet("Built integrations with card processors and OCR-based data entry"),

  jobHead("Software Analyst", "Stuart Maue", "Jun 2006 to Aug 2016"),
  meta("First professional role"),
  bullet("Developed ELLA, a Java web application for client dashboards, dashcards, charts, and reporting, so clients could visualize and manage their data"),
  bullet("Built the web layer on Java and integrated it with Oracle Portal and PL/SQL on Oracle databases"),
  bullet("Extended the platform to a .NET desktop application for legal auditing that connected to the Oracle database"),
  bullet("Built a .NET web application for law firms to enter timekeeper data"),

  sectionHead("Skills"),
  skillLine("Leadership", "Distributed team management (US, Canada, Pakistan, India), hiring, planning, stakeholder reporting"),
  skillLine("AI", "AI-DLC design, agentic coding tools (Claude Code, Cursor), MCP tooling, agent guardrails and prompts"),
  skillLine("Engineering", "C#, .NET and .NET Core, ASP.NET Core, Blazor, Entity Framework, Java, SQL, PL/SQL, Oracle, Python"),
  skillLine("Cloud and DevOps", "Azure portal, Azure VMs, Microsoft Entra ID, Azure DevOps Pipelines, GitHub Actions, CI/CD, IIS, NGINX, Ubuntu"),
  skillLine("Security and compliance", "SOC 2 Type I and II, PCI scanning, penetration testing, OAuth2, SSO and MFA, policy writing, evidence collection"),
  skillLine("Regulatory", "WCAG/AODA, GDPR, CPPA/CPRA, Dodd-Frank"),

  sectionHead("Education"),
  twoLine("BS, Computer Engineering, University of Missouri-Rolla (now Missouri University of Science and Technology)", "2003 to 2007. Minor in Computer Science and Mathematics."),
  twoLine("Jefferson College", "Two-year scholarship, 2001 to 2003"),

  sectionHead("Publications"),
  twoLine("Evolving Digital Circuits Using Hybrid Particle Swarm Optimization and Differential Evolution", "International Journal of Neural Systems, 2006"),
  twoLine("Empirical Study of an Unconstrained Modified Particle Swarm Optimization", "IEEE Congress on Evolutionary Computation, 2006"),
  twoLine("Evolving Combinational Logic Circuits Using a Hybrid Quantum Evolution and Particle Swarm Inspired Algorithm", "2005 NASA/DoD Conference on Evolvable Hardware, 2005"),
];

const doc = new Document({
  creator: "Phill Moore",
  title: "Phill Moore Resume",
  styles: { default: { document: { run: { font: FONT, size: 21, color: BODY } } } },
  numbering: {
    config: [{
      reference: "dots",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 360, hanging: 240 } }, run: { color: ACCENT } },
      }],
    }],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1008, bottom: 1008, left: 1080, right: 1080 },
      },
    },
    children,
  }],
});

Packer.toBuffer(doc).then((b) => fs.writeFileSync(process.argv[2] || "Phill-Moore-Resume.docx", b));
