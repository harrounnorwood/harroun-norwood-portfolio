// ---------------------------------------------------------------------------
// All of the words on this site live here. Edit this file to make the
// portfolio yours — you shouldn't need to touch the components for basic
// updates. Anything still marked "EDIT ME" needs a link you haven't added yet.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Harroun",
  fullName: "Harroun Patilano Norwood",
  initials: "HPN",
  role: "Executive Assistant",
  subRole: "Inbox · Calendar · Research · SOPs · Automation",
  location: "Baliwag, Bulacan, Philippines",
  availability: "Available for full-time work",
  tagline:
    "I handle the operations so you can focus on growth. From inbox zero to seamless scheduling — I'm the behind-the-scenes partner that keeps your business moving forward.",
  email: "harrounnorwood@gmail.com",
  phone: "+63 930 756 1163",
  resumeUrl: "/resume.pdf", // EDIT ME: drop your resume PDF into /public/
  socials: {
    linkedin: "https://www.linkedin.com/in/harroun-norwood-a92911422/",
    github: "https://github.com/harrounnorwood",
    upwork: "https://www.upwork.com/freelancers/~yourid", // EDIT ME
    onlinejobs: "https://www.onlinejobs.ph/", // EDIT ME: add your full profile link
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Nodes for the hero "workflow" diagram.
export const workflowNodes = [
  {
    tag: "RECEIVE",
    tagType: "trigger" as const,
    title: "Task or request arrives",
    detail: "Email, Slack message, or form submission lands",
  },
  {
    tag: "MANAGE",
    tagType: "action" as const,
    title: "Handled, scheduled & tracked",
    detail: "Sorted, replied to, or logged without you lifting a finger",
  },
  {
    tag: "DELIVER",
    tagType: "action" as const,
    title: "Report, SOP, or summary ready",
    detail: "Formatted exactly how you like, on time, every time",
  },
  {
    tag: "RESULT",
    tagType: "trigger" as const,
    title: "You focus on what matters",
    detail: "More hours for decisions only you can make",
  },
];

export const about = {
  heading: "The assistant who keeps everything on track",
  paragraphs: [
    "I'm Harroun — a tech-forward Executive Assistant. I combine traditional administrative support with an IT background to build systems that save teams time and eliminate manual work.",
    "What sets me apart is a builder mindset: if I perform a repetitive task three times, I automate it using tools like Make.com, n8n, or Google Apps Script. During my public sector OJT, I managed daily data encoding projects, routed official division documents, and kept digital systems running efficiently.",
    "Whether you're a founder, consultant, or scaling team — if you need a reliable, proactive partner to manage inbox zero, schedule calendar conflicts, and document your processes, I'm ready to jump in.",
  ],
  highlights: [
    { label: "Based in", value: "Baliwag, Bulacan, PH (GMT+8)" },
    { label: "Graduating", value: "July 2026 · Cum Laude · BSIT" },
    { label: "Working style", value: "Async-friendly, proactive, documents everything" },
  ],
};

export const services = [
  {
    icon: "Inbox",
    title: "Inbox & calendar management",
    description:
      "I keep your inbox at zero — triaging, labeling, drafting replies, and flagging what needs your attention. Your calendar stays clean and conflict-free with smart scheduling and reminders.",
    tools: "Gmail · Google Calendar · Outlook · Calendly",
  },
  {
    icon: "Search",
    title: "Research & competitive analysis",
    description:
      "Need to know your market, vet a vendor, or find the right tool? I deliver structured, decision-ready research summaries — not walls of raw text — so you can act fast.",
    tools: "Google Workspace · Notion · Microsoft 365",
  },
  {
    icon: "FileText",
    title: "SOPs, docs & checklists",
    description:
      "I document processes as I learn them, so nothing lives only in someone's head. Handoffs become painless and your team can onboard new people without reinventing the wheel.",
    tools: "Notion · Google Docs · Microsoft Word · Loom",
  },
  {
    icon: "Database",
    title: "Data entry & CRM maintenance",
    description:
      "Accurate, structured data entry and ongoing upkeep for your CRM, spreadsheets, or database — with light scripting to handle the repetitive parts automatically.",
    tools: "Airtable · Notion · HubSpot · Google Sheets",
  },
  {
    icon: "Workflow",
    title: "Automation & systems setup",
    description:
      "I connect the tools you already use so information flows between them on its own. Less copy-paste, fewer dropped balls, more time back in your day.",
    tools: "Make.com · n8n · Zapier · Google Apps Script",
  },
  {
    icon: "Users",
    title: "Project & task coordination",
    description:
      "I track moving parts, follow up with stakeholders, update project boards, and make sure nothing slips through the cracks — so you always know where things stand.",
    tools: "Notion · ClickUp · Trello · Asana · Slack",
  },
];

export const stack = [
  {
    category: "Communication & scheduling",
    items: [
      "Gmail",
      "Google Calendar",
      "Outlook",
      "Calendly",
      "Slack",
      "Zoom",
      "Microsoft Teams",
    ],
  },
  {
    category: "Productivity & project management",
    items: [
      "Notion",
      "Airtable",
      "ClickUp",
      "Trello",
      "Asana",
      "Google Workspace",
      "Microsoft 365",
    ],
  },
  {
    category: "Automation & AI tools",
    items: [
      "Make.com",
      "n8n",
      "Zapier",
      "Google Apps Script",
      "ChatGPT",
      "Claude AI",
      "Gemini",
    ],
  },
  {
    category: "Tech & development",
    items: [
      "Node.js",
      "REST APIs",
      "MongoDB",
      "Google Sheets (advanced)",
      "Git / GitHub",
    ],
  },
];

// Reverse-chronological order.
export const experience = [
  {
    period: "April 2026",
    title: "Administrative & Data Operations Intern",
    org: "BENRO — Natural Resources Management Division",
    description:
      "Completed 500 hours of OJT managing data encoding and validation for NRMD Accreditation Sticker 2026 records — plate numbers, OR numbers, client details — across thousands of entries. Processed and routed official documents between divisions and partner government offices, maintained digital and physical filing systems, and created reports in Word, Excel, and Canva.",
    type: "work" as const,
  },
  {
    period: "September 2025",
    title: "Back-End Programmer — Capstone Project",
    org: "Baliwag Polytechnic College",
    description:
      "Built REST API routes using Node.js and Express for the Assist N Achieve International School Portal, a web-based school management system. Designed MongoDB collections for user accounts and enrollment records, and worked in an agile team with structured documentation.",
    type: "work" as const,
  },
  {
    period: "March 2025",
    title: "Back-End Programmer — IPT102 Project",
    org: "Baliwag Polytechnic College",
    description:
      "Converted a frontend-only prototype into a full MERN-stack application for the Herdoza Fitness Gym Membership & Booking System. Built authentication, membership management, and booking endpoints; designed MongoDB schemas and connected the frontend for live data updates.",
    type: "work" as const,
  },
  {
    period: "Expected July 2026",
    title: "BS Information Technology",
    org: "Baliwag Polytechnic College",
    description:
      "Cum Laude. Focus on web development — REST APIs, MongoDB, and JavaScript across the stack. Technical depth that directly supports building and automating EA workflows.",
    type: "education" as const,
  },
  {
    period: "2021 – 2022",
    title: "ICT – Programming (Senior High School)",
    org: "Next Generation Technological College",
    description:
      "Graduated with High Honors. Grade 12 Batch President — led 300+ students, organized events, and coordinated between students and faculty. Early proof of leadership, organization, and follow-through.",
    type: "education" as const,
  },
];

export const projects = [
  {
    title: "Automation Workflow — Inbox to Sheet",
    description:
      "A Make.com scenario that watches for new form submissions and emails, logs them, and categorizes entries into a structured Google Sheet automatically — eliminating manual copy-paste for lead and inquiry tracking.",
    tags: ["Make.com", "Google Sheets", "Automation", "EA workflow"],
    link: "",
    linkLabel: "Add demo link",
  },
  {
    title: "Assist N Achieve — School Management Portal",
    description:
      "Capstone project: a full web-based school management portal with REST API routes and MongoDB collections for user accounts, enrollment records, and data validation — built collaboratively with agile workflows and structured documentation.",
    tags: ["Node.js", "Express.js", "MongoDB", "REST API", "Docs"],
    link: "", // EDIT ME: add GitHub or live link
    linkLabel: "Add GitHub link",
  },
  {
    title: "Herdoza Fitness — Membership & Booking System",
    description:
      "MERN-stack upgrade of a frontend-only prototype. Implemented user authentication, membership management, and booking endpoints with MongoDB schemas — wiring the frontend for live data updates.",
    tags: ["Node.js", "React", "MongoDB", "MERN"],
    link: "", // EDIT ME: add GitHub link
    linkLabel: "Add GitHub link",
  },
  {
    title: "Graduation Photo Microsite",
    description:
      "A Tagalog-language graduation site with a photo gallery and countdown — built as a personal project to sharpen frontend layout, typography, and responsive design skills.",
    tags: ["Next.js", "HTML & CSS", "Design"],
    link: "", // EDIT ME: add your live site link
    linkLabel: "Add live link",
  },
];

export const certifications = [
  {
    title: "AI Ready ASEAN — 12-Hour AI Learning Program",
    issuer: "ASEAN Foundation & Google.org",
    date: "March 2026",
    link: "/asean-cert-solo.pdf",
  },
];

export const contact = {
  heading: "Ready to take things off your plate?",
  description:
    "I'm actively looking for a full-time remote role. Whether you need someone to manage your inbox, coordinate your team, or build systems that save you hours every week — I'm ready to hit the ground running. Let's talk.",
};


