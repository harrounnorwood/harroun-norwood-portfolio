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
    "Tech-savvy BSIT graduate pursuing a Virtual Assistant, Executive Assistant, or administrative support role, with hands-on experience in administrative support and data operations. I bring accuracy, tech fluency, and reliable follow-through to keep your operations moving.",
  email: "harrounnorwood@gmail.com",
  phone: "+63 930 756 1163",
  resumeUrl: "/Harroun_Norwood_Resume_Updated_GIP.pdf",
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
    "I'm Harroun, a BSIT graduate pursuing a remote Executive Assistant, Virtual Assistant, or administrative support role. I bring hands-on experience in administrative support and data operations from a 500-hour internship and a Government Internship Program placement, including high-volume data work, document routing, and records management.",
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
    period: "September to December 2026",
    title: "Government Internship Program (GIP) Intern",
    org: "Persons with Disability Affairs Office, City Social Welfare and Development Office",
    description:
      "Provided administrative support through data entry for 238 PWD and 50 senior citizen forms. Organized an 8,300+ record PWD master list into 27 barangay sheets, maintained disability tracking forms, and helped organize a 5,186-beneficiary rice assistance masterlist and field distribution to 3,987 beneficiaries. Also encoded event attendance and supported office programs.",
    type: "work" as const,
  },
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

export const executiveCalendarCaseStudy = {
  id: "executive-calendar-management",
  title: "Executive Calendar Management",
  badge: "SAMPLE CLIENT PROJECT",
  role: "Executive Assistant",
  category: "Executive Assistant",
  shortDescription:
    "Professional executive calendar planning and time-management system designed to organize meetings, protect focus time, and streamline an executive's workday.",
  toolsText: "Google Calendar • Executive Support • Time Management",
  tags: [
    "Google Calendar",
    "Google Workspace",
    "Calendar Management",
    "Executive Support",
    "Time Management",
  ],
  thumbnail: "/calendar_weekly.png",
  disclaimers: [
    "Portfolio Demonstration",
    "Simulated Executive Calendar",
    "Sample Client Project",
  ],
  scenario: {
    heading: "The Executive Scheduling Dilemma",
    context:
      "A fast-scaling tech executive with 35+ hours of back-to-back weekly meetings, facing cognitive overload, constant double-bookings, and zero uninterrupted time for strategic deep work or high-stakes decision making.",
    painPoints: [
      {
        title: "Fragmented Focus Time",
        desc: "Random 30-minute gaps between meetings left no room for deep strategic work, resulting in late-night catch-up sessions.",
      },
      {
        title: "Meeting Overruns & Zero Buffers",
        desc: "Back-to-back calls without transition buffers caused cascading delays, late arrivals, and high daily cognitive fatigue.",
      },
      {
        title: "Uncontrolled Calendar Access",
        desc: "Anyone with a booking link or internal invite could schedule over crucial focus periods and personal wellness blocks.",
      },
      {
        title: "Missing Agendas & Context",
        desc: "Meetings started without defined goals, relevant documents, or prior briefings, wasting valuable executive attention.",
      },
    ],
  },
  snapshot: {
    role: "Executive Virtual Assistant / EA",
    type: "Simulated Executive Client Support",
    toolsUsed: ["Google Calendar", "Google Workspace", "Calendly", "Google Meet / Zoom", "Notion / Slack"],
    primaryObjective:
      "Transform reactive schedule chaos into an organized, proactive time architecture that protects executive energy and guarantees 10+ hours of weekly deep work.",
  },
  system: {
    heading: "The Color-Coded Time Architecture",
    description:
      "Every block on the calendar serves a designated cognitive purpose. By utilizing structured color categories, the executive can assess their weekly energy balance and daily flow at a single glance.",
    colorCodes: [
      {
        name: "Internal Meetings",
        colorHex: "#EAB308",
        colorBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
        purpose: "Team standups, leadership syncs, 1:1 check-ins, operations & hiring reviews.",
      },
      {
        name: "Client & Prospect Meetings",
        colorHex: "#22C55E",
        colorBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        purpose: "External partner calls, client strategy sessions, business development, and prospect demos.",
      },
      {
        name: "Focus Time & Deep Work",
        colorHex: "#A855F7",
        colorBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
        purpose: "Protected, no-interruption blocks for strategic planning, board deck review, and high-impact tasks.",
      },
      {
        name: "Admin & Inbox Processing",
        colorHex: "#F97316",
        colorBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
        purpose: "Daily triage, email processing, task coordination, and end-of-day reconciliation.",
      },
      {
        name: "Personal & Wellness",
        colorHex: "#0EA5E9",
        colorBg: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
        purpose: "Guaranteed 1-hour lunch shield, workout sessions, and mental breaks to prevent burnout.",
      },
      {
        name: "Travel & Buffers",
        colorHex: "#EF4444",
        colorBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
        purpose: "Commute windows, transit buffers, and pre/post meeting breathing room.",
      },
    ],
    rules: [
      {
        rule: "Speedy Meetings Discipline",
        detail:
          "Standardized 25-minute (for 30m) and 50-minute (for 60m) slots to automatically inject 5-10 minute natural recovery buffers between calls.",
      },
      {
        rule: "Morning Deep Work Shield",
        detail:
          "Mornings before 10am are prioritized for strategic focus and executive planning before external interruptions begin.",
      },
      {
        rule: "Non-Negotiable Lunch Block",
        detail:
          "12:00 PM – 1:00 PM daily is locked out to protect physical energy and sustained afternoon clarity.",
      },
    ],
  },
  showcaseViews: [
    {
      id: "day",
      label: "Daily View (Focused Flow)",
      image: "/calendar_day.png",
      badge: "Micro Execution & Precision",
      summary:
        "A breakdown of Monday, October 5th showcasing how morning planning leads into deep work, leadership alignment, client strategy, and clean EOD closure.",
      highlights: [
        "8:00 AM – 9:00 AM: Weekly Planning & Priorities kick-off.",
        "9:00 AM – 10:15 AM: Dedicated Focus Time for high-priority initiatives.",
        "12:00 PM – 1:00 PM: Protected lunch break without meeting intrusions.",
        "4:30 PM – 5:00 PM: End-of-Day Review & Tomorrow Prep ensuring nothing slips through the cracks.",
      ],
    },
    {
      id: "weekly",
      label: "Weekly View (Core Schedule)",
      image: "/calendar_weekly.png",
      badge: "Macro Rhythm & Cadence",
      summary:
        "Balanced distribution of internal syncs, high-value client strategy, protected focus blocks, and buffer windows across October 2026.",
      highlights: [
        "Color-coded categories give instant visibility into energy expenditure.",
        "Mondays kick off with weekly planning, while Fridays wrap with finance & next-week prep.",
        "Mid-day focus blocks (Wed/Thu) are fiercely guarded against ad-hoc bookings.",
        "Travel times (red) and buffers are blocked out explicitly ahead of commitments.",
      ],
    },
    {
      id: "month",
      label: "Monthly View (Strategic Planning)",
      image: "/calendar_month.png",
      badge: "Long-Range Planning",
      summary:
        "Month-long structural layout for October 2026 illustrating regular recurring rhythms, consistency, and predictable executive availability.",
      highlights: [
        "Consistent weekly operating rhythms maintained without scheduling drift.",
        "Balanced meeting density avoiding dangerous back-to-back cluster days.",
        "Holidays and key milestone deadlines planned proactively weeks in advance.",
      ],
    },
  ],
  methodology: [
    {
      step: "01",
      title: "Strategic Gatekeeping",
      desc: "Every invite is vetted against current quarterly priorities. Low-value requests are redirected to async email, delegated, or declined with courteous executive language.",
    },
    {
      step: "02",
      title: "Mandatory Agenda Enforcement",
      desc: "No meeting is confirmed without a clear agenda, goal, and attached prep materials. Attendees receive briefing docs 24 hours prior.",
    },
    {
      step: "03",
      title: "Buffer & Travel Cushioning",
      desc: "Automatic padding between calls prevents cascading tardiness and accommodates timezone shifts across international clients.",
    },
    {
      step: "04",
      title: "Daily Morning & Evening Briefs",
      desc: "Executive receives a concise Slack/Email daily briefing each morning outlining today's lineup, required decisions, and context notes.",
    },
  ],
  beforeAfter: [
    {
      metric: "Meeting Load & Overlap",
      before: "35+ hrs/week with frequent double-bookings and ad-hoc interruptions",
      after: "18–22 curated hrs/week with ZERO double-bookings and structured time",
    },
    {
      metric: "Deep Work / Focus Blocks",
      before: "0–2 hours fragmented across tiny gaps; forced to work late nights",
      after: "10–14 protected hours/week locked in prime cognitive energy zones",
    },
    {
      metric: "Meeting Preparation",
      before: "Arriving without context; scrambling for links and documents",
      after: "100% of meetings equipped with agendas, participant dossiers, and links",
    },
    {
      metric: "Executive Burnout / Energy",
      before: "Exhausted by 2 PM; reactive firefighting throughout the entire day",
      after: "Sustainable pacing, protected lunch, and clear end-of-day closure",
    },
  ],
  workflowSteps: [
    {
      num: "1",
      name: "Triage & Filter",
      action: "Review incoming scheduling requests, verify urgency, and check priority alignment.",
    },
    {
      num: "2",
      name: "Time & Buffer Placement",
      action: "Match request to optimal cognitive slot (e.g. external vs internal) and inject 10-15m buffer.",
    },
    {
      num: "3",
      name: "Context & Link Setup",
      action: "Generate secure Meet/Zoom links, attach dossiers, pitch decks, or meeting notes directly.",
    },
    {
      num: "4",
      name: "Confirmation & Sync",
      action: "Send polite confirmations with calendar invites and timezone conversions clearly marked.",
    },
    {
      num: "5",
      name: "Daily Audit & Reconciliation",
      action: "Review tomorrow's schedule at 4:30 PM, resolve sudden conflicts, and issue the daily executive digest.",
    },
  ],
  tools: [
    {
      name: "Google Calendar",
      role: "Core calendar management, color-coded time architecture, multiple layered schedules, and recurring event cadences.",
      icon: "Calendar",
    },
    {
      name: "Google Workspace",
      role: "Gmail inbox triage, Google Meet video integration, Docs meeting briefings, and Drive asset linking.",
      icon: "FolderKanban",
    },
    {
      name: "Calendly / Smart Booking",
      role: "Customized booking links with pre-set buffers, daily booking caps, and required qualifying questionnaires.",
      icon: "Clock",
    },
    {
      name: "Notion & Slack",
      role: "Async meeting agendas, stakeholder briefing cards, and daily morning/evening digest broadcasting.",
      icon: "MessageSquare",
    },
  ],
  outcomes: [
    { value: "12+ hrs", label: "Strategic focus time reclaimed per week" },
    { value: "0", label: "Double-bookings or scheduling conflicts" },
    { value: "100%", label: "Meetings with pre-vetted agendas & links" },
    { value: "15 min", label: "Guaranteed recovery buffer between external calls" },
  ],
};

export const projects = [
  {
    title: "Executive Calendar Management",
    category: "Sample Client Project",
    role: "Executive Assistant",
    description:
      "Professional executive calendar planning and time-management system designed to organize meetings, protect focus time, and streamline an executive's workday.",
    toolsText: "Google Calendar • Executive Support • Time Management",
    tags: [
      "Google Calendar",
      "Google Workspace",
      "Calendar Management",
      "Executive Support",
      "Time Management",
    ],
    thumbnail: "/calendar_weekly.png",
    link: "#calendar-case-study",
    linkLabel: "View Case Study →",
    status: "featured" as const,
    isCaseStudy: true,
  },
  {
    title: "Assist N Achieve, School Management Portal",
    category: "Academic Capstone",
    role: "Back End Programmer",
    description:
      "Capstone project: a full web based school management portal with REST API routes and MongoDB collections for user accounts, enrollment records, and data validation, built collaboratively with agile workflows, structured documentation, and role based access control.",
    toolsText: "Node.js • Express.js • MongoDB • REST API",
    tags: ["Node.js", "Express.js", "MongoDB", "REST API", "Docs"],
    link: "",
    linkLabel: "Not hosted",
    status: "offline" as const,
    isCaseStudy: false,
  },
  {
    title: "Herdoza Fitness, Membership and Booking System",
    category: "Course Project",
    role: "Back End Programmer",
    description:
      "MERN stack upgrade of a frontend only prototype. Implemented user authentication, membership management, and booking endpoints with MongoDB schemas, wired the frontend for live data updates, and tested all endpoints with Postman.",
    toolsText: "Node.js • React • MongoDB • MERN",
    tags: ["Node.js", "React", "MongoDB", "MERN", "Postman"],
    link: "",
    linkLabel: "Not hosted",
    status: "offline" as const,
    isCaseStudy: false,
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



