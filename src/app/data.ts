// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
  name: "Vikash Bharti",
  initials: "VB",
  // Drop a square photo at public/vikash-avatar.jpg and set this to "/vikash-avatar.jpg".
  avatar: null as string | null,
  location: "Bengaluru, India",
  email: "vikashbharti445@gmail.com",
  roles: ["Full-Stack Developer", "MERN Stack Developer", "Data Analytics Enthusiast", "Competitive Programmer"],
  headline: "Health & Wellness Intern @ Pazcare · CSE Graduate @ MNNIT Allahabad",
  tagline:
    "I build full-stack web apps with React, Node.js and MongoDB, and I like turning data into clear decisions. Currently helping Pazcare run its health and wellness benefits for companies across India.",
  about: [
    "I'm a Computer Science graduate from MNNIT Allahabad, now working as a Health & Wellness Intern at Pazcare, an InsurTech company in employee benefits. Before this I was an Onboarding Intern there, setting up insurer dashboards and checking policy data before it reached HR teams.",
    "Outside work I build MERN-stack products with real-time updates, payments and secure sign-in, and I've done research on detecting hateful content in text and images. I'm interested in data analytics, technology and business operations, and I solve DSA problems regularly on LeetCode and Codeforces.",
  ],
  focus: [
    { title: "Full-Stack Development", text: "React, Node.js, Express and MongoDB apps with JWT + OTP auth, Socket.IO and payments." },
    { title: "Data & Analytics", text: "Benefit-usage tracking, data checks and reporting with Python, SQL and Excel." },
    { title: "Problem Solving", text: "500+ DSA problems solved · LeetCode 1776 · Codeforces Pupil." },
  ],
  links: {
    github: "https://github.com/vikash380771",
    linkedin: "https://www.linkedin.com/in/vikash-bharti-10760a255",
    leetcode: "https://leetcode.com/u/Vikash_380771/",
    resume: "/resume.pdf",
  },
};

export const stats = [
  { value: "500+", label: "DSA problems solved" },
  { value: "1776", label: "LeetCode max rating" },
  { value: "291", label: "Global rank, LC Biweekly 169" },
  { value: "7", label: "Projects shipped" },
];

export type Role = {
  title: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience = {
  company: "Pazcare",
  companyNote: "InsurTech · Employee benefits",
  location: "Bengaluru, India · Hybrid",
  period: "Sep 2026 — Present",
  roles: [
    {
      title: "Health & Wellness Intern",
      period: "Nov 2026 — Present",
      current: true,
      summary: "Working with the Health & Wellness team on wellness operations for client companies.",
      points: [
        "Support wellness operations and coordinate with client HR teams.",
        "Track how employees use their health benefits and flag gaps.",
        "Analyse benefit data and prepare reports for the team.",
      ],
      tags: ["Data analysis", "Reporting", "Excel", "Client coordination"],
    },
    {
      title: "Onboarding Intern",
      period: "Sep 2026 — Nov 2026",
      summary: "Took new client policies from insurer documents to a live HR dashboard.",
      points: [
        "Set up insurer dashboards from quotation and RFQ requirements and policy specifications.",
        "Checked insurer data: member details, payment information, GST/PAN, proforma invoices, quotations and RFQs.",
        "Set up policy and coverage details — GMC, GPA, GTL, sum insured, bank details and other parameters.",
        "Resolved data and setup issues with CSM leads, managers and sales leads before publishing policies and members to the HR interface.",
      ],
      tags: ["GMC", "GPA", "GTL", "Data validation", "Policy setup"],
    },
  ] as Role[],
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  points?: string[];
  tags: string[];
  category: "Full-Stack" | "Backend" | "ML Research";
  period?: string;
  featured?: boolean;
  team?: boolean;
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    name: "Multimodal Hate Content Detection",
    tagline: "Research project · MNNIT Allahabad",
    description: "A system that flags hateful content in both text and images, using NLP and computer vision.",
    points: [
      "DistilBERT / BERT for text and CLIP (ViT-Base) for images",
      "Data preprocessing, feature extraction, model training and evaluation",
      "Text: 73% accuracy, 0.73 weighted F1 · Images: 63% accuracy, 0.62 weighted F1",
    ],
    tags: ["Python", "NLP", "DistilBERT", "BERT", "CLIP", "Computer Vision"],
    category: "ML Research",
    period: "May 2026",
    featured: true,
  },
  {
    name: "TechTutor",
    tagline: "Platform connecting tutors and students",
    description: "A MERN-stack learning platform where students find tutors, buy courses and learn online.",
    points: [
      "Secure sign-in with JWT, bcrypt and OTP login by email (Nodemailer)",
      "Cloudinary media uploads and Razorpay payments",
      "Admin dashboard with full CRUD for courses, users and content",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary"],
    category: "Full-Stack",
    period: "Jun 2025",
    featured: true,
    team: true,
    live: "https://tech-tutor-001.vercel.app/",
    code: "https://github.com/Gautam12546/TechTutor",
  },
  {
    name: "ClinicHub",
    tagline: "Doctor appointment system",
    description: "Book, cancel and manage doctor appointments, with real-time updates and notifications.",
    tags: ["React", "Redux Toolkit", "Node.js", "Socket.IO", "MongoDB"],
    category: "Full-Stack",
    period: "May 2025",
    team: true,
    live: "https://clinichub-004.onrender.com/",
    code: "https://github.com/shivamkumarmzp48/ClinicHub",
  },
  {
    name: "EventHive",
    tagline: "Event management platform",
    description: "Discover, register for and organise events, with role-based access for users and organisers and live updates.",
    tags: ["React 19", "Tailwind", "Express", "MongoDB", "Socket.IO", "JWT"],
    category: "Full-Stack",
    period: "Feb 2026",
    live: "https://event-hive-bice-one.vercel.app/",
    code: "https://github.com/vikash380771/EventHive",
  },
  {
    name: "Fenmo Expense Tracker",
    tagline: "Personal expense tracker",
    description: "Record, filter and total expenses; money stored as integer paise and duplicate-safe inserts with UUIDs.",
    tags: ["React", "Express", "MongoDB Atlas", "Vercel", "Render"],
    category: "Full-Stack",
    period: "Feb 2026",
    live: "https://fenmo-expense-tracker-lime.vercel.app",
    code: "https://github.com/vikash380771/Fenmo-Expense-Tracker",
  },
  {
    name: "Restro",
    tagline: "QR-code restaurant ordering",
    description: "Scan a table's QR code to see the menu, order and pay; admins manage items, availability and offers.",
    tags: ["React", "Tailwind", "Express", "MongoDB", "QRCode"],
    category: "Full-Stack",
    period: "Jul 2024",
    team: true,
    live: "https://restro-zeta.vercel.app/",
    code: "https://github.com/Gautam12546/PROJECTST026",
  },
  {
    name: "Splitwise Backend API",
    tagline: "Expense-splitting REST API",
    description: "Users, shared expenses, balances and settle-ups, with date filters and a monthly email report.",
    tags: ["Node.js", "Express", "Sequelize", "SQLite", "Nodemailer"],
    category: "Backend",
    period: "Mar 2026",
    code: "https://github.com/vikash380771/splitwise-backend-api",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C", "C++", "JavaScript", "Python", "SQL"] },
  { group: "Frontend", items: ["React", "Redux Toolkit", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Socket.IO", "JWT & bcrypt", "Nodemailer"] },
  { group: "Databases", items: ["MongoDB", "Mongoose", "SQLite", "Sequelize"] },
  { group: "Data & ML", items: ["Data analysis", "Excel", "NLP", "BERT / DistilBERT", "CLIP"] },
  { group: "Tools", items: ["Git & GitHub", "VS Code", "Postman", "Cloudinary", "Razorpay", "Vercel", "Render"] },
];

export const coreCS = ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "DBMS"];

export const coding = {
  platforms: [
    { name: "LeetCode", value: "1776", note: "Max contest rating", href: "https://leetcode.com/u/Vikash_380771/" },
    { name: "Codeforces", value: "1265", note: "Pupil" },
    { name: "Problems", value: "500+", note: "Solved across platforms" },
  ],
  contests: [
    { rank: "291", of: "27,939", contest: "LeetCode Biweekly Contest 169" },
    { rank: "3,128", of: "27,973", contest: "LeetCode Weekly Contest 473" },
  ],
};

export const education = [
  {
    school: "Motilal Nehru National Institute of Technology (MNNIT), Allahabad",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2022 — 2026",
    score: "CGPA 7.36 / 10",
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Gajokhar, Varanasi",
    degree: "Class XII · CBSE",
    period: "2021",
    score: "85%",
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Ramgarh, Chandauli",
    degree: "Class X · CBSE",
    period: "2019",
    score: "92.8%",
  },
];

export const achievements = [
  {
    title: "Mentor & Team Member — 3GR.Special",
    detail: "Apr 2024 — Present · guiding students for NEET, JEE and other entrance exams, and helping them choose colleges.",
    href: "https://www.3grspecial.com/",
  },
  {
    title: "Captain & Coordinator — MNNIT Hockey Club",
    detail: "Led the institute team in inter-college tournaments; ran practice sessions, fitness drills and team meetings.",
  },
  {
    title: "Organiser — MNNIT Hockey League (MHL)",
    detail: "Organised the league in March 2025 with high participation.",
  },
  {
    title: "All India Inter-NIT Athletics, 2023–24",
    detail: "Bronze in Long Jump and Silver in 4×400 m Relay, representing MNNIT.",
  },
];
