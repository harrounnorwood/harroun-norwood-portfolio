// ---------------------------------------------------------------------------
// All of the words on this site live here. Edit this file to make the
// portfolio yours. You shouldn't need to touch the components for basic
// updates.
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
    "Tech savvy BSIT graduate with 500 hours of hands-on administrative and data operations experience. I combine Google Workspace, Microsoft 365, and AI tools to keep your operations running smoothly while you focus on growth.",
  email: "harrounnorwood@gmail.com",
  phone: "+63 930 756 1163",
  resumeUrl: "/Harroun_Norwood_Resume_Updated.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/harroun-norwood-a92911422/",
    github: "https://github.com/harrounnorwood",
    upwork: "https://www.upwork.com/freelancers/~01f00636cbeaab5bdc?mp_source=share",
    onlinejobs: "https://www.onlinejobs.ph/jobseekers/info/5178095",
    calendly: "https://calendly.com/harrounnorwood/new-meeting",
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
    step: "01",
    tag: "RECEIVE",
    tagType: "trigger" as const,
    icon: "Inbox",
    title: "Task or request arrives",
    detail: "Email, Slack message, or form submission lands",
  },
  {
    step: "02",
    tag: "MANAGE",
    tagType: "action" as const,
    icon: "SlidersHorizontal",
    title: "Handled, scheduled & tracked",
    detail: "Sorted, replied to, or logged without you lifting a finger",
  },
  {
    step: "03",
    tag: "DELIVER",
    tagType: "action" as const,
    icon: "Send",
    title: "Report, SOP, or summary ready",
    detail: "Formatted exactly how you like, on time, every time",
  },
  {
    step: "04",
    tag: "RESULT",
    tagType: "trigger" as const,
    icon: "Sparkles",
    title: "You focus on what matters",
    detail: "More hours for decisions only you can make",
  },
];

export const about = {
  heading: "The assistant who keeps everything on track",
  paragraphs: [
    "I'm Harroun, a tech savvy BSIT graduate pursuing a full time remote Executive Assistant or a Virtual Assistant role. I bring hands-on experience in administrative support and data operations from a 500-hour government internship, where I managed high-volume data encoding, routed official documents between divisions, and rebuilt filing systems that cut search time for the whole office.",
    "I'm skilled in Google Workspace, Microsoft 365, and digital filing systems, with a strong habit of accuracy on repetitive, detail-heavy tasks. I learn new tools quickly, stay comfortable with multiple priorities in a fast-paced environment, and look for ways to automate anything I do three times.",
    "Whether you're a founder, consultant, or scaling team, I'm ready to hit the ground running on inbox zero, calendar management, research, and building the systems that keep your day to day operations running without friction.",
  ],
  highlights: [
    { label: "Based in", value: "Baliwag, Bulacan, PH (GMT+8)" },
    { label: "Education", value: "BSIT · Cum Laude · Baliwag Polytechnic College" },
    { label: "Working style", value: "Async friendly, detail oriented, documents everything" },
  ],
};

export const heroStats = [
  { value: "500+", label: "OJT hours" },
  { value: "24h", label: "avg. response" },
  { value: "100%", label: "remote-ready" },
];

export const services = [
  {
    icon: "Inbox",
    title: "Inbox & calendar management",
    description:
      "I keep your inbox at zero by triaging, labeling, drafting replies, and flagging what needs your attention. Your calendar stays clean and conflict free with smart scheduling and reminders.",
    tools: "Gmail · Google Calendar · Outlook · Calendly",
  },
  {
    icon: "Database",
    title: "Data entry & validation",
    description:
      "High volume, accurate data entry and validation. This is the kind of work I did across hundreds of government records during my 500-hour internship. Structured, consistent, and careful.",
    tools: "Google Sheets · Microsoft Excel · Google Forms · Notion",
  },
  {
    icon: "FolderOpen",
    title: "Document processing & digital filing",
    description:
      "I route, sort, and maintain both digital and physical records so nothing gets lost. I rebuilt filing systems from scratch during my OJT, cutting the time staff spent searching for documents.",
    tools: "Google Drive · Google Docs · Microsoft Word · Canva",
  },
  {
    icon: "Bot",
    title: "AI-assisted research & drafting",
    description:
      "I use ChatGPT, Claude, and Gemini to accelerate research, summarize information, and draft polished written outputs. That includes email replies and reports, shaped to fit what you need.",
    tools: "ChatGPT · Claude · Gemini · Prompt Engineering",
  },
  {
    icon: "BarChart2",
    title: "Report & presentation preparation",
    description:
      "I turn raw data into clean, formatted reports and presentations on request. That might be an Excel summary, a Word document, or a Canva deck your team is proud to share.",
    tools: "Microsoft Excel · Microsoft Word · Canva · Google Docs",
  },
  {
    icon: "Users",
    title: "Project & task coordination",
    description:
      "I track moving parts, follow up with stakeholders, update project boards, and make sure nothing slips through the cracks so you always know where things stand.",
    tools: "Notion · ClickUp · Trello · Slack · Microsoft Teams",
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
      "Google Chat",
    ],
  },
  {
    category: "Productivity & project management",
    items: [
      "Google Workspace",
      "Microsoft 365",
      "Notion",
      "Trello",
      "ClickUp",
      "Canva",
      "Google Docs",
    ],
  },
  {
    category: "AI tools & prompt engineering",
    items: [
      "ChatGPT",
      "Claude AI",
      "Gemini",
      "Prompt Engineering",
      "AI-assisted research",
    ],
  },
  {
    category: "Technical",
    items: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "React",
      "MongoDB",
      "REST APIs",
      "Git / GitHub",
      "Postman",
    ],
  },
];

// Latest items first.
export const experience = [
  {
    period: "January to April 2026",
    title: "Administrative & Data Operations Intern",
    org: "Natural Resources Management Division, BENRO",
    description:
      "Completed 500 hours of OJT managing data encoding and validation for NRMD Accreditation Sticker 2026 records, including plate numbers, OR numbers, and client details across hundreds of entries while maintaining consistent accuracy with minimal errors. Processed and routed official documents daily between divisions and partner government offices. Rebuilt filing systems for digital and physical office records, cutting staff search time. Produced Canva presentations and Excel and Word reports on request.",
    type: "work" as const,
  },
  {
    period: "September 2025",
    title: "Back End Programmer, Capstone Project",
    org: "Baliwag Polytechnic College",
    description:
      "Built REST API routes using Node.js and Express for the Assist N Achieve International School Portal, a web-based school management system. Designed MongoDB collections for user accounts and enrollment records, implemented authentication and role-based access control, and collaborated in an agile team with structured documentation.",
    type: "project" as const,
  },
  {
    period: "March 2025",
    title: "Back End Programmer, IPT102 Project",
    org: "Baliwag Polytechnic College",
    description:
      "Converted a frontend only prototype into a full MERN stack application for the Herdoza Fitness Gym Membership and Booking System. Built authentication, membership management, and booking endpoints, designed MongoDB schemas, connected the frontend for live data updates, and tested endpoints with Postman.",
    type: "work" as const,
  },
  {
    period: "July 2026",
    title: "BS Information Technology",
    org: "Baliwag Polytechnic College",
    description:
      "Graduated Cum Laude. Focus on web development, REST APIs, MongoDB, and JavaScript across the stack. Technical depth that directly supports building and automating EA workflows.",
    type: "education" as const,
  },
  {
    period: "2020 – 2022",
    title: "ICT Programming, Senior High School",
    org: "Next Generation Technological College",
    description:
      "Graduated with High Honors. Grade 12 Batch President, led 300+ students, organized events, and coordinated between students and faculty. Early proof of leadership, organization, and follow through.",
    type: "education" as const,
  },
];

export const projects = [
  {
    title: "Assist N Achieve, School Management Portal",
    description:
      "Capstone project: a full web based school management portal with REST API routes and MongoDB collections for user accounts, enrollment records, and data validation, built collaboratively with agile workflows, structured documentation, and role based access control.",
    tags: ["Node.js", "Express.js", "MongoDB", "REST API", "Docs"],
    link: "",
    linkLabel: "Not hosted",
    status: "offline" as const,
  },
  {
    title: "Herdoza Fitness, Membership and Booking System",
    description:
      "MERN stack upgrade of a frontend only prototype. Implemented user authentication, membership management, and booking endpoints with MongoDB schemas, wired the frontend for live data updates, and tested all endpoints with Postman.",
    tags: ["Node.js", "React", "MongoDB", "MERN", "Postman"],
    link: "",
    linkLabel: "Not hosted",
    status: "offline" as const,
  },
];

export const certifications = [
  {
    title: "AI Ready ASEAN, 12 Hour AI Learning Program",
    issuer: "ASEAN Foundation & Google.org",
    date: "March 2026",
    link: "/asean-cert-solo.pdf",
  },
];

export const contact = {
  heading: "Ready to take things off your plate?",
  description:
    "I'm actively looking for a full time remote role. Whether you need someone to manage your inbox, coordinate your team, or build systems that save you hours every week, I'm ready to hit the ground running. Let's talk.",
};


