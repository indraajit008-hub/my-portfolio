// js/config.js — THE ONLY FILE THE OWNER EDITS
/** All personal content for the site. Change this file, then refresh. */
export const SITE_CONFIG = Object.freeze({
  name: "Indraajit B",
  firstName: "Indraajit",
  role: "Second-year engineering student",
  status: "Open to work",
  tagline: "Second-year engineering student | Cybersecurity enthusiast | Always learning. I’m passionate about securing digital systems and actively building my skills one project at a time.",
  aboutHeading: "Curious by nature.",
  aboutHeadingAccent: "Building with purpose.",
  about: [
    "I’m a Computer Science Engineering student with a strong interest in cybersecurity, AI, and building useful digital products. I enjoy exploring how technology works and turning ideas into practical applications.",
    "Through projects like TraceShield AI, LineGuard Assist, PollTrack AI, Learn Mate, and other productivity and learning tools, I’m continuously improving my skills in development, problem-solving, and UI/UX design.",
    "I believe in learning by building, experimenting with new ideas, and creating technology that solves real-world problems."
  ],
  photo: "assets/img/indraajit.jpg?v=3",
  aboutDetails: [
    { label: "Education", value: "B.E. Computer Science and Engineering" },
    { label: "College", value: "Mahendra Engineering College, Namakkal" },
    { label: "Career Focus", value: "AI & Cybersecurity" },
    { label: "Core Strengths", value: "AI Application Development · AI-Powered App Building · Problem Solving" }
  ],
  location: "Salem, Tamil Nadu, India",
  email: "indraajit008@gmail.com",
  whatsapp: "919080982604",
  resumeUrl: "",
  replyNote: "Usually replies within a day.",
  socials: {
    instagram: "",
    linkedin: "https://www.linkedin.com/in/indraajit-b-b7b82a362?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/indraajit008-hub"
  },
  services: [
    { title: "Web development", description: "Responsive websites and web apps, from landing pages to full projects." },
    { title: "Python and automation", description: "Scripts and small tools that remove repeated manual work." },
    { title: "AI prototypes", description: "Quick working demos using Gemini and Google AI Studio." }
  ],
  projects: [
    {
      number: "01",
      title: "CyberDashboard",
      subtitle: "Cybersecurity Learning Dashboard",
      summary: "A cybersecurity learning dashboard that helps me organize my daily learning activities, track study sessions, manage tasks, and explore cybersecurity resources.",
      features: [
        "Study Timer",
        "Todo List",
        "Activity Stats",
        "Cyber Resources",
        "Cyber News"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Hacker News API"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "02",
      title: "PollTrack AI",
      subtitle: "WhatsApp Poll Tracking & Verification",
      summary: "A tool designed to simplify WhatsApp poll participation tracking and help identify who has voted and who has not.",
      features: [
        "Member List Upload",
        "WhatsApp Poll Screenshot Upload",
        "Voter Extraction",
        "Voted / Not Voted Tracking",
        "Match Verification",
        "Member Directory",
        "Report Export"
      ],
      tags: [],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "03",
      title: "LineGuard Assist",
      subtitle: "Factory Cyber-Physical Threat Detection",
      achievement: "TCS iON AI Hackathon",
      summary: "An industrial cybersecurity project that helps factory operators distinguish between normal machine breakdowns and potential cyber threats affecting industrial machines.",
      features: [
        "Real-Time Machine Monitoring",
        "Cyberattack Simulation",
        "Guided Incident Check",
        "Normal Breakdown vs Cyber Incident Detection",
        "English & Tamil Guidance",
        "Traffic-Light Dashboard",
        "Incident Log",
        "CSV Export"
      ],
      tags: ["Google Stitch", "Antigravity", "Google AI Studio"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "04",
      title: "Learn Mate",
      subtitle: "AI Study Companion",
      summary: "An AI-powered study companion that helps students learn interactively and monitor their study progress.",
      features: [
        "AI Chat",
        "Voice Interaction",
        "Study Progress Tracking"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Claude API", "Web Speech API"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "05",
      title: "Resume-to-Job Matcher",
      subtitle: "Resume & Skill Gap Analyzer",
      summary: "A resume analysis tool that helps users compare their resumes with job descriptions, understand their compatibility, and identify skills they may need to improve.",
      features: [
        "Resume Matching",
        "Skill Gap Analysis",
        "Match Score",
        "Identity Masking"
      ],
      tags: ["Streamlit", "FastAPI", "SQLite", "Sentence Transformers"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "06",
      title: "TaskFlow",
      subtitle: "Task Management App",
      summary: "A task management application designed to help users organize their daily activities and manage tasks more efficiently.",
      features: [
        "Account Management",
        "Create, Edit, and Delete Tasks",
        "Priority Filters",
        "Status Filters",
        "Sorting"
      ],
      tags: ["HTML", "CSS", "JavaScript", "localStorage"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "07",
      title: "TraceShield AI",
      subtitle: "AI-Powered Email Threat Intelligence Platform",
      summary: "An email threat intelligence platform designed to detect phishing, email impersonation, and suspicious email activity while helping users investigate potential threats.",
      features: [
        "Multi-Engine Email Threat Detection",
        "Threat Risk Dashboard & Analytics",
        "Geographic Email Relay Trace",
        "IOC Repository & Threat Knowledge Graph",
        "Forensic Case Management & Chain of Custody",
        "Investigation Reports & Audit Artifacts"
      ],
      tags: ["AI/ML", "NLP", "Email Header Analysis", "Threat Intelligence", "Graph Visualization"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      number: "08",
      title: "Digital Twin",
      subtitle: "AI Learning Companion",
      summary: "An AI learning platform that analyzes learning behaviour in a privacy-conscious way to identify students' learning difficulties and provide personalized learning support.",
      features: [
        "Privacy Shield",
        "Learning Activity Tracking",
        "Engagement Analytics",
        "Topic Discovery",
        "AI Struggle Detection",
        "3-Level Smart Help",
        "Voice Assistant",
        "Weekly Learning Reports",
        "Personalized Study Plan"
      ],
      tags: [],
      liveUrl: "",
      repoUrl: ""
    }
  ],
  process: [
    { title: "Discovery", description: "Understand the goal, the users, and the limits." },
    { title: "Design", description: "Sketch the layout and choose type and color." },
    { title: "Development", description: "Build it clean, responsive, and accessible." },
    { title: "Launch", description: "Test on real devices, publish, and keep improving." }
  ],
  tools: [
    "Python", "C", "MongoDB", "Linux", "Google AI Studio", "Gemini",
    "HTML", "CSS", "JavaScript", "Git", "GitHub", "VS Code"
  ],
  skills: [
    { group: "AI & ML", icon: "ai", items: ["Google AI Studio", "Gemini"] },
    { group: "Programming", icon: "code", items: ["Python", "C"] },
    { group: "Databases", icon: "database", items: ["MongoDB"] },
    { group: "Cybersecurity", icon: "shield", items: ["Cybersecurity fundamentals"] },
    { group: "Systems", icon: "terminal", items: ["Linux", "Operating Systems basics"] },
    { group: "Web", icon: "globe", items: ["HTML", "CSS", "JavaScript"] }
  ],
  /* Additional manual stats (Certificates and Hackathon merit are derived automatically) */
  stats: [
    { label: "Projects", value: 8, suffix: "+" }
  ],
  certificates: [
    { title: "Programming Fundamentals using Python, Part 2", issuer: "Infosys Springboard", date: "2026-10", url: "" },
    { title: "Getting Started with Linux Fundamentals (RH104)", issuer: "Red Hat", date: "2026-10", url: "" },
    { title: "Programming Fundamentals using Python, Part 1", issuer: "Infosys Springboard", date: "2026-09", url: "" },
    { title: "Relational to Document Model", issuer: "MongoDB University", date: "2026-09", url: "" },
    { title: "Develop AI-powered Prototypes in Google AI Studio", issuer: "Google Cloud", date: "2026-09", url: "" },
    { title: "Python Foundation Certification", issuer: "Infosys", date: "", url: "" },
    { title: "C Programming", issuer: "Sri Saai Computer Centre", date: "", url: "" },
    { title: "Prompt Engineering Certification: Master AI", issuer: "Udemy", date: "", url: "" },
    { title: "IT Networking Fundamentals for Complete Beginners", issuer: "Udemy", date: "", url: "" }
  ],
  achievements: [
    { number: "01", type: "hackathon", category: "HACKATHON", title: "Merit position, AI Hackathon", detail: "TCS iON AI Hackathon, certificate of merit (Oct 2026).", date: "2026-10" },
    { number: "02", type: "hackathon", category: "IDEATHON", title: "Second Prize Winner, IDEATHON 2026", detail: "Second Prize at IDEATHON 2026, organized by ZYNTRIXA – Department of Computer Science and Engineering, Mahendra Engineering College (Aug 2026).", date: "2026-08" }
  ],
  codingProfiles: [
    { platform: "HackerRank", handle: "", url: "" /* TODO: add HackerRank profile URL */ },
    { platform: "GeeksforGeeks", handle: "", url: "" /* TODO: add GeeksforGeeks profile URL */ },
    { platform: "CodeChef", handle: "", url: "" /* TODO: add CodeChef profile URL */ }
  ],
  seo: {
    title: "Indraajit B | Engineering student and web developer",
    description: "Portfolio of Indraajit B, a second-year engineering student building with Python, AI and the web.",
    siteUrl: "https://example.com/",
    ogImage: "assets/img/og-image.png"
  },
  theme: { accent: "#8ab4ff" }
});

/** Deep clone helper to get a mutable copy of default config */
export function getDefaultConfig() {
  return JSON.parse(JSON.stringify(SITE_CONFIG));
}

/** Loads saved config from localStorage ("pf_data") or falls back to SITE_CONFIG */
export function getActiveConfig() {
  try {
    const saved = localStorage.getItem("pf_data");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        return Object.assign(getDefaultConfig(), parsed);
      }
    }
  } catch (error) {
    /* Storage blocked or invalid JSON, fall back to default */
  }
  return getDefaultConfig();
}

/** Saves updated configuration to localStorage */
export function saveActiveConfig(data) {
  try {
    localStorage.setItem("pf_data", JSON.stringify(data));
    return true;
  } catch (error) {
    return false;
  }
}

/** Clears saved edits and restores defaults */
export function resetActiveConfig() {
  try {
    localStorage.removeItem("pf_data");
    return true;
  } catch (error) {
    return false;
  }
}
