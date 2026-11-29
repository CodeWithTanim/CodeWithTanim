export type ProjectSection = 'featured' | 'more' | 'client' | 'optional';

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  sheetNum: string;
  section: ProjectSection;
  title: string;
  category: ('web' | 'python' | 'security' | 'desktop' | 'games')[];
  categoryLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  image: string;
  repoUrl?: string | null;
  repos?: ProjectRepoLink[];
  liveUrl?: string | null;
  liveLabel?: string;
  tech: string;
  apiJsonUrl?: string;
  challenges: string[];
  improvements: string[];
  features?: string[];
}

export interface Certificate {
  id: string;
  title: string;
  provider: 'Coursera' | 'HackerRank' | 'Hackathon' | 'Internship';
  issuer?: string;
  description: string;
  issueDate: string;
  image: string;
  verifyUrl: string;
  verifyLabel?: string;
  isExternalLink?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  description: string;
  highlightProjects: { name: string; url: string }[];
}

export const PROFILE = {
  name: "MD SAMIUR RAHMAN TANIM",
  headline: "Full-Stack Web Developer & Software Engineer",
  statusFlag: "Available for Full-Time Software Engineering Roles",
  bio: "I build and ship full-stack web applications with Next.js, React, Node.js, and Django, covering authentication, Stripe payments, role-based dashboards, and AI features. I've completed 3 industry internships in web development, Python, and cybersecurity, and built projects under deadline pressure at multiple hackathons. I'm looking for a junior full-stack role where I can ship real features and keep learning.",
  portraitImage: "/Images/Personal/tanim.png",
  resumePdf: "/CodeWithTanim_resume.pdf",
  email: "codewithtanim@gmail.com",
  whatsapp: "+880 1326 157012",
  whatsappUrl: "https://wa.me/8801326157012",
  phones: [
    { label: "Phone", number: "+880 1326 157012" }
  ],
  locations: "Guwahati, Assam, India | Pabna, Rajshahi, Bangladesh",
  stats: [
    {
    label: "Projects Completed",
    value: "39"
  },
    { label: "Industry Internships", value: "03" },
    { label: "Verified Credentials", value: "18" },
    { label: "Academic Standing", value: "4th Year (CSE)" },
    { label: "Current Availability", value: "Open to Hire" }
  ],
  socialLinks: [
    { name: "GitHub", url: "https://github.com/CodeWithTanim", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/CodeWithTanim/", icon: "linkedin" },
    { name: "Facebook", url: "https://www.facebook.com/CodeWithTanim/", icon: "facebook" },
    { name: "YouTube", url: "https://www.youtube.com/@CodeWithTanim", icon: "youtube" },
    { name: "Discord", url: "https://discord.gg/5Ed5WzMbjb", icon: "discord" }
  ]
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "2 Month Web Developer Intern",
    company: "Codec Technologies India",
    companyUrl: "https://codectechnologies.in/",
    period: "July 01, 2026 – August 31, 2026",
    description: "Built full-stack web platforms including high-performance commerce and course management engines.",
    highlightProjects: [
      { name: "Full-Stack E-Commerce Store", url: "https://github.com/CodeWithTanim/Full-Stack-E-Commerce" },
      { name: "Online Learning Management System", url: "https://github.com/CodeWithTanim/Online-Learning-Management-System" }
    ]
  },
  {
    id: "exp-2",
    role: "2-Month Cyber Security Intern",
    company: "Codec Technologies India",
    companyUrl: "https://codectechnologies.in/",
    period: "July 01, 2025 – August 31, 2025",
    description: "Conducted hands-on security labs, cryptanalysis, hash cracking simulations, and ransomware sandboxing.",
    highlightProjects: [
      { name: "Cryptography-Algorithms-Implementation", url: "https://github.com/CodeWithTanim/Cryptography-Algorithms-Implementation" },
      { name: "Password-Cracking-and-Hashing-Algorithms", url: "https://github.com/CodeWithTanim/Password-Cracking-and-Hashing-Algorithms" },
      { name: "Custom-Ransomware-Simulation", url: "https://github.com/CodeWithTanim/Custom-Ransomware-Simulation" }
    ]
  },
  {
    id: "exp-3",
    role: "1-Month Python Developer Intern",
    company: "Codec Technologies India",
    companyUrl: "https://codectechnologies.in/",
    period: "June 10, 2025 – July 10, 2025",
    description: "Developed Python data analysis systems, interactive dashboards, and NLP document parsing algorithms.",
    highlightProjects: [
      { name: "Real-Time-Stock-Market-Dashboard", url: "https://github.com/CodeWithTanim/real-time-stock-market-dashboard" },
      { name: "Automated-Resume-Parser", url: "https://github.com/CodeWithTanim/automated-resume-parser" }
    ]
  }
];

export interface TechSkill {
  name: string;
  category: string;
}

export const TECH_STACK: TechSkill[] = [
  { name: "Python", category: "Language" },
  { name: "HTML/CSS", category: "Frontend" },
  { name: "JavaScript", category: "Language" },
  { name: "ReactJS", category: "Frontend" },
  { name: "NextJS", category: "Framework" },
  { name: "BetterAuth", category: "Auth & Security" },
  { name: "MongoDB", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "PHP", category: "Backend" },
  { name: "Digital Marketing", category: "Marketing & Growth" },
  { name: "Git & GitHub", category: "Tooling" }
];

export const PROJECTS: Project[] = [
  {
    "id": "fixmate",
    "sheetNum": "01/17",
    "section": "featured",
    "title": "FixMate",
    "category": [
      "web"
    ],
    "categoryLabel": "Next.js / Stripe",
    "tagline": "Next.js repair service booking platform with Stripe, role-based dashboards, and real-time job tracking.",
    "description": "FixMate is a modern, full-stack repair service booking platform built with Next.js. It connects customers with verified technicians for smartphone, laptop, and home appliance repairs, featuring service browsing, booking management, role-based dashboards, real-time job tracking, and secure Stripe payments.",
    "image": "/Images/Projects/fixmate.png",
    "repos": [
      {
        "label": "Client Repo",
        "url": "https://github.com/CodeWithTanim/FixMate"
      },
      {
        "label": "Server Repo",
        "url": "https://github.com/CodeWithTanim/FixMate-Server"
      }
    ],
    "liveUrl": "https://fix-mate-flame.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • Stripe • Role-Based Dashboard • Real-Time Tracking",
    "challenges": [
      "Synchronizing real-time repair job status updates across customer, technician, and admin dashboards.",
      "Integrating secure Stripe checkout flows with role-based booking permissions."
    ],
    "improvements": [
      "Add automated SMS/WhatsApp repair milestone alerts."
    ]
  },
  {
    "id": "full-stack-e-commerce",
    "sheetNum": "02/17",
    "section": "featured",
    "title": "Full-Stack E-Commerce Store",
    "category": [
      "web"
    ],
    "categoryLabel": "Next.js 16 / Prisma",
    "tagline": "Storefront and admin panel built with Next.js 16, Prisma, MySQL, and Stripe.",
    "description": "Storefront and admin panel built with Next.js 16, Prisma, and MySQL. Includes Stripe, cash-on-delivery workflows, and cookie-based sessions.",
    "image": "/Images/Projects/ecommerce-store.png",
    "repoUrl": "https://github.com/CodeWithTanim/Full-Stack-E-Commerce",
    "liveUrl": null,
    "tech": "Next.js 16 • Prisma • MySQL • Stripe • Admin Panel",
    "challenges": [
      "Coordinating Prisma database transactions across cart items, inventory levels, and Stripe webhooks.",
      "Managing SSR caching and revalidation states in Next.js App Router."
    ],
    "improvements": [
      "Deploy production build and add real-time shipment tracking."
    ]
  },
  {
    "id": "care-circle",
    "sheetNum": "03/17",
    "section": "featured",
    "title": "care-circle",
    "category": [
      "web"
    ],
    "categoryLabel": "Next.js / Gemini AI",
    "badge": "PromptWars Top 150",
    "tagline": "Elderly care platform with Gemini AI assistant and medication reminders.",
    "description": "Elderly care platform with shared medication schedules, dose tracking, appointments, vitals, email reminders, and a Gemini-powered assistant.",
    "image": "/Images/Projects/care-circle.png",
    "repoUrl": "https://github.com/CodeWithTanim/care-circle",
    "liveUrl": "https://care-circle-ochre.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • Gemini AI • Tailwind CSS",
    "challenges": [
      "Designing accessible high-contrast UI for seniors while managing multi-caregiver sync.",
      "Integrating conversational Gemini AI health assistance with medication context."
    ],
    "improvements": [
      "Add WhatsApp medication reminder webhooks and emergency SOS alerts."
    ]
  },
  {
    "id": "omnishield-ai",
    "sheetNum": "04/17",
    "section": "featured",
    "title": "OmniShield-AI",
    "category": [
      "web",
      "security"
    ],
    "categoryLabel": "AI / Cyber Defense",
    "badge": "VibeX Codes Top 40",
    "tagline": "Scam, UPI, and phishing defense platform with explainable threat alerts.",
    "description": "Fraud defense platform for citizens, retail shops, and factories. Covers scam detection, UPI and phishing defense, fake procurement alerts, and explanations for flagged threats.",
    "image": "/Images/Projects/omnishield-ai.png",
    "repoUrl": "https://github.com/CodeWithTanim/OmniShield-AI",
    "liveUrl": "https://omnishield-ai-eight.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • AI / NLP • Phishing Defense",
    "challenges": [
      "Optimizing real-time heuristic scam and phishing detection with minimal false positives.",
      "Providing clear explanations for flagged threats."
    ],
    "improvements": [
      "Expand browser extension and SMS/WhatsApp scam detection integrations."
    ]
  },
  {
    "id": "lms-platform",
    "sheetNum": "05/17",
    "section": "featured",
    "title": "Online Learning Management System",
    "category": [
      "web",
      "python"
    ],
    "categoryLabel": "Vue 3 + Django REST",
    "tagline": "Responsive LMS built on a distinct Vue 3, Django REST Framework, and PostgreSQL stack.",
    "description": "Responsive LMS built with Vue 3, TypeScript, Pinia, Vue Router, Tailwind CSS, Django REST Framework, and PostgreSQL.",
    "image": "/Images/Projects/lms-platform.png",
    "repoUrl": "https://github.com/CodeWithTanim/Online-Learning-Management-System",
    "liveUrl": null,
    "tech": "Vue 3 • TypeScript • Pinia • Django REST • PostgreSQL",
    "challenges": [
      "Structuring modular Pinia state management across nested course and lesson modules.",
      "Integrating Django REST Framework APIs with persistent progress sync."
    ],
    "improvements": [
      "Deploy live demo and add automated quiz evaluations."
    ]
  },
  {
    "id": "studiospace",
    "sheetNum": "06/17",
    "section": "featured",
    "title": "StudioSpace",
    "category": [
      "web"
    ],
    "categoryLabel": "Marketplace / Booking",
    "tagline": "Creative studio marketplace with booking, live availability, and transparent pricing.",
    "description": "Marketplace for creative studios with listings, transparent pricing, live availability, and reservation management.",
    "image": "/Images/Projects/studiospace.png",
    "repos": [
      {
        "label": "Client Repo",
        "url": "https://github.com/CodeWithTanim/StudioSpace"
      },
      {
        "label": "Server Repo",
        "url": "https://github.com/CodeWithTanim/StudioSpace-Server"
      }
    ],
    "liveUrl": "https://studiospace-tau.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • Booking Engine • Client/Server API",
    "challenges": [
      "Synchronizing multi-tenant studio availability calendars to prevent double bookings.",
      "Building dynamic pricing tiers based on duration and equipment packages."
    ],
    "improvements": [
      "Add 360-degree virtual studio walkthrough previews."
    ]
  },
  {
    "id": "resource-share-platform",
    "sheetNum": "07/17",
    "section": "more",
    "title": "resource-share-platform",
    "category": [
      "web"
    ],
    "categoryLabel": "Campus / Hackathon",
    "badge": "Code Conqueror India 2026",
    "tagline": "Built for Code Conqueror India 2026 — institutional platform for sharing campus facilities.",
    "description": "Institutional platform for sharing campus equipment, laboratories, and specialized facilities, built for Code Conqueror India 2026.",
    "image": "/Images/Projects/resource-share-platform.png",
    "repoUrl": "https://github.com/CodeWithTanim/resource-share-platform",
    "liveUrl": "https://resource-share-platform-xi.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • Tailwind CSS • PostgreSQL",
    "challenges": [
      "Implementing role-based permission tiers for students, lab technicians, and faculty.",
      "Preventing overlapping facility reservations with concurrency checks."
    ],
    "improvements": [
      "Add student ID barcode check-in and maintenance alert logs."
    ]
  },
  {
    "id": "formfarm",
    "sheetNum": "08/17",
    "section": "more",
    "title": "FormFarm",
    "category": [
      "web"
    ],
    "categoryLabel": "Backend SaaS / API",
    "tagline": "Formspree-style API-focused backend SaaS for handling form submissions.",
    "description": "Formspree-style SaaS for handling form submissions via API endpoints, payload validation, and dashboard tracking.",
    "image": "/Images/Projects/formfarm.png",
    "repoUrl": "https://github.com/CodeWithTanim/FormFarm",
    "liveUrl": null,
    "tech": "TypeScript • Express • MongoDB • REST API • JWT",
    "challenges": [
      "Designing schema-less payload parsing with CORS support and spam filtering.",
      "Securing per-endpoint cryptographic keys and submission dashboards."
    ],
    "improvements": [
      "Add webhook integrations and Telegram instant submission alerts."
    ]
  },
  {
    "id": "telecloud",
    "sheetNum": "09/17",
    "section": "more",
    "title": "TeleCloud",
    "category": [
      "web",
      "python"
    ],
    "categoryLabel": "FastAPI / MTProto",
    "tagline": "Personal cloud storage web app powered by FastAPI and private Telegram channels via MTProto.",
    "description": "Personal cloud storage web app that uses a private Telegram channel through MTProto and FastAPI.",
    "image": "/Images/Projects/telecloud.png",
    "repoUrl": "https://github.com/CodeWithTanim/TeleCloud",
    "liveUrl": null,
    "tech": "Python • FastAPI • MTProto • JavaScript • Cloud Storage",
    "challenges": [
      "Chunking large file streams and respecting Telegram MTProto rate limits.",
      "Streaming authenticated media directly through a memory-efficient proxy."
    ],
    "improvements": [
      "Add nested folder hierarchy and client-side file encryption."
    ]
  },
  {
    "id": "ranginsutarbunon",
    "sheetNum": "10/17",
    "section": "more",
    "title": "RanginSutarBunon",
    "category": [
      "web"
    ],
    "categoryLabel": "Next.js 16 / E-Commerce",
    "tagline": "Next.js 16 + React 19 + MongoDB e-commerce store for a real handmade crochet business.",
    "description": "E-commerce site for handmade crochet products, built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and MongoDB Atlas.",
    "image": "/Images/Projects/rangin-sutar-bunon.png",
    "repoUrl": "https://github.com/CodeWithTanim/RanginSutarBunon",
    "liveUrl": "https://rangin-sutar-bunon.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js 16 • React 19 • TypeScript • Tailwind CSS v4 • MongoDB Atlas",
    "challenges": [
      "Configuring Tailwind CSS v4 with React 19 server components.",
      "Maintaining persistent shopping cart state across SSR transitions."
    ],
    "improvements": [
      "Integrate local payment gateways and customer photo reviews."
    ]
  },
  {
    "id": "bazar-dor",
    "sheetNum": "11/17",
    "section": "more",
    "title": "Bazar-dor",
    "category": [
      "web"
    ],
    "categoryLabel": "Bengali Localized App",
    "tagline": "Bengali-localized web app for tracking daily commodity prices across Bangladesh.",
    "description": "Bengali-localized web app for viewing, comparing, and tracking daily commodity prices across major markets in Bangladesh.",
    "image": "/Images/Projects/bazar-dor.png",
    "repoUrl": "https://github.com/CodeWithTanim/Bazar-dor",
    "liveUrl": "https://bazardor-lemon.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • React • TypeScript • Bengali Localization",
    "challenges": [
      "Normalizing regional market units into consistent price comparisons.",
      "Crafting crisp, readable Bengali UI typography across mobile devices."
    ],
    "improvements": [
      "Add historical price trend charts and community-verified price updates."
    ]
  },
  {
    "id": "privacy-snap",
    "sheetNum": "12/17",
    "section": "more",
    "title": "Privacy-Snap",
    "category": [
      "web",
      "security"
    ],
    "categoryLabel": "Client-Side Privacy",
    "tagline": "Browser-based local image metadata remover with zero uploads.",
    "description": "Browser-based tool for inspecting and removing metadata from JPEG, PNG, and WebP images locally, without uploads or image re-encoding.",
    "image": "/Images/Projects/privacy-snap.png",
    "repoUrl": "https://github.com/CodeWithTanim/Privacy-Snap",
    "liveUrl": "https://privacy-snap.vercel.app/",
    "liveLabel": "Live Demo",
    "tech": "Next.js • TypeScript • Client-Side EXIF Parser • Zero-Upload",
    "challenges": [
      "Parsing binary EXIF/chunk headers strictly in browser-side JavaScript.",
      "Preserving lossless image quality while stripping metadata segments."
    ],
    "improvements": [
      "Add batch drag-and-drop zip export for multiple images."
    ]
  },
  {
    "id": "telegram-parallel",
    "sheetNum": "13/17",
    "section": "optional",
    "title": "Telegram-Parallel",
    "category": [
      "desktop"
    ],
    "categoryLabel": "Electron App",
    "tagline": "Desktop app for managing multiple Telegram accounts with Electron, Vite, and Tailwind CSS.",
    "description": "Desktop app for managing multiple Telegram accounts, built with Electron, Vite, and Tailwind CSS.",
    "image": "/Images/Projects/telegram-parallel.png",
    "repoUrl": "https://github.com/CodeWithTanim/Telegram-Parallel",
    "liveUrl": null,
    "tech": "Electron • Vite • Tailwind CSS • Node.js",
    "challenges": [
      "Isolating local session storage and webview partition contexts between parallel Telegram accounts.",
      "Optimizing memory consumption for background processes."
    ],
    "improvements": [
      "Add global keyboard shortcuts for fast account switching."
    ]
  },
  {
    "id": "whatsapp-parallel",
    "sheetNum": "14/17",
    "section": "optional",
    "title": "WhatsApp-Parallel",
    "category": [
      "desktop"
    ],
    "categoryLabel": "Electron App",
    "tagline": "Desktop app for managing multiple WhatsApp accounts with Electron, Vite, and Tailwind CSS.",
    "description": "Desktop app for managing multiple WhatsApp accounts, built with Electron, Vite, and Tailwind CSS.",
    "image": "/Images/Projects/whatsapp-parallel.png",
    "repoUrl": "https://github.com/CodeWithTanim/WhatsApp-Parallel",
    "liveUrl": null,
    "tech": "Electron • Vite • Tailwind CSS • Webviews",
    "challenges": [
      "Managing separate browser sessions and partitions without cross-account cookie leakage.",
      "Supporting audio/video permissions inside Electron webview containers."
    ],
    "improvements": [
      "Add custom notification alert sounds and quick account switching."
    ]
  },
  {
    "id": "cryptography-algorithms-implementation",
    "sheetNum": "15/17",
    "section": "optional",
    "title": "Cryptography-Algorithms-Implementation",
    "category": [
      "security",
      "python"
    ],
    "categoryLabel": "Cryptography / Python",
    "tagline": "Python implementations of classical and modern cryptography algorithms.",
    "description": "Python implementations of classical and modern cryptography algorithms including AES, RSA, digital signatures, and hashing.",
    "image": "/Images/Projects/Cryptography-Algorithms-Implementation.jpeg",
    "repoUrl": "https://github.com/CodeWithTanim/Cryptography-Algorithms-Implementation",
    "liveUrl": null,
    "tech": "Python • AES • RSA • PyCryptodome",
    "challenges": [
      "Implementing asymmetric key pair generation and PKCS#1 OAEP padding schemes.",
      "Benchmarking algorithmic execution time across datasets."
    ],
    "improvements": [
      "Extend support for post-quantum cryptography algorithms."
    ]
  },
  {
    "id": "password-cracking-and-hashing-algorithms",
    "sheetNum": "16/17",
    "section": "optional",
    "title": "Password-Cracking-and-Hashing-Algorithms",
    "category": [
      "security",
      "python"
    ],
    "categoryLabel": "Security & Hash Labs",
    "tagline": "Educational Python project on password security, salting, and hashing algorithms.",
    "description": "Educational project on password security and hashing algorithms, exploring salting, dictionary attacks, and brute-force concepts.",
    "image": "/Images/Projects/Password-Cracking-and-Hashing-Algorithms.jpg",
    "repoUrl": "https://github.com/CodeWithTanim/Password-Cracking-and-Hashing-Algorithms",
    "liveUrl": null,
    "tech": "Python • Hashlib • Bcrypt • Argon2",
    "challenges": [
      "Comparing performance and memory hardness of MD5/SHA-256 vs. Bcrypt and Argon2.",
      "Implementing multi-threaded dictionary attacks in Python."
    ],
    "improvements": [
      "Add interactive CLI benchmark visualizations."
    ]
  },
  {
    "id": "nitro-rush",
    "sheetNum": "17/17",
    "section": "optional",
    "title": "Nitro-Rush",
    "category": [
      "games",
      "web"
    ],
    "categoryLabel": "Fun / Games",
    "tagline": "High-speed arcade racing game powered by custom HTML5 Canvas physics.",
    "description": "High-speed racing game built with custom HTML5 Canvas rendering, collision detection, and Web Audio API.",
    "image": "/Images/Projects/nitro-rush.png",
    "repoUrl": "https://github.com/CodeWithTanim/Nitro-Rush",
    "liveUrl": "https://codewithtanim.github.io/Nitro-Rush/",
    "liveLabel": "Live Demo",
    "tech": "HTML5 Canvas • JavaScript • Web Audio API • Game Physics",
    "challenges": [
      "Maintaining smooth 60 FPS canvas rendering and collision bounds without external game engines."
    ],
    "improvements": [
      "Add online leaderboard and touch controls for mobile."
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    "id": "coursera-1",
    "title": "Programming with JavaScript",
    "provider": "Coursera",
    "issuer": "Meta",
    "description": "Core JavaScript concepts, functions, objects, testing, and event-driven web development by Meta.",
    "issueDate": "Dec 16, 2023",
    "image": "/Images/Certificates/Coursera/Programming-with-JavaScript.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/MYNSX43JV3YT"
  },
  {
    "id": "coursera-7",
    "title": "Foundations of Cybersecurity",
    "provider": "Coursera",
    "issuer": "Google",
    "description": "Google Cybersecurity certificate covering security principles, threat models, and defense frameworks.",
    "issueDate": "May 22, 2024",
    "image": "/Images/Certificates/Coursera/Foundations-of-Cybersecurity.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/EUK9VEJUCZ32"
  },
  {
    "id": "coursera-13",
    "title": "Introduction to Python Programming",
    "provider": "Coursera",
    "issuer": "University of Pennsylvania",
    "description": "Core Python programming, data structures, modular design, and problem-solving from UPenn.",
    "issueDate": "Nov 11, 2024",
    "image": "/Images/Certificates/Coursera/Introduction-to-Python-Programming.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/S69AQPBSHTJM"
  },
  {
    "id": "hackerrank-1",
    "title": "Problem Solving (Intermediate)",
    "provider": "HackerRank",
    "issuer": "HackerRank",
    "description": "Certified intermediate DSA and algorithmic problem-solving covering dynamic data structures, recursion, graphs, and trees.",
    "issueDate": "Dec 5, 2024",
    "image": "/Images/Certificates/HackerRank/problem_solving_intermediate.jpg",
    "verifyUrl": "https://www.hackerrank.com/certificates/27d319a8214d"
  },
  {
    "id": "coursera-8",
    "title": "Play It Safe: Manage Security Risks",
    "provider": "Coursera",
    "issuer": "Google",
    "description": "Google Cybersecurity course on assessing and mitigating security risks with NIST CSF and CIS Controls.",
    "issueDate": "May 22, 2024",
    "image": "/Images/Certificates/Coursera/Play-It-Safe-Manage-Security-Risks.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/3EUACNSRHBDR"
  },
  {
    "id": "coursera-9",
    "title": "Introduction to Python for Cybersecurity",
    "provider": "Coursera",
    "issuer": "Infosec",
    "description": "Applying Python to automated log auditing, network inspection, and defensive security scripting.",
    "issueDate": "May 22, 2024",
    "image": "/Images/Certificates/Coursera/Introduction-to-Python-for-Cybersecurity.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/45NHQ4ZQX3VR"
  },
  {
    "id": "coursera-16",
    "title": "Operating Systems Fundamentals",
    "provider": "Coursera",
    "issuer": "Akamai Technologies, Inc.",
    "description": "Process scheduling, virtual memory paging, file systems, IPC, and concurrency fundamentals.",
    "issueDate": "May 8, 2025",
    "image": "/Images/Certificates/Coursera/Operating-Systems-Fundamentals.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/ON6PS23T947H"
  },
  {
    "id": "hackerrank-3",
    "title": "Python (Basic)",
    "provider": "HackerRank",
    "issuer": "HackerRank",
    "description": "Validates fundamental Python programming fluency, data structures, comprehensions, and control flow.",
    "issueDate": "Dec 5, 2024",
    "image": "/Images/Certificates/HackerRank/python_basic.png",
    "verifyUrl": "https://www.hackerrank.com/certificates/1faf4b8bd96e"
  },
  {
    "id": "hackerrank-5",
    "title": "CSS (Basic)",
    "provider": "HackerRank",
    "issuer": "HackerRank",
    "description": "Validates proficiency in CSS cascade, selectors, box model, flexbox, and responsive layouts.",
    "issueDate": "Oct 26, 2024",
    "image": "/Images/Certificates/HackerRank/css.jpg",
    "verifyUrl": "https://www.hackerrank.com/certificates/6873cd8b13a6"
  },
  {
    "id": "hackerrank-4",
    "title": "Java (Basic)",
    "provider": "HackerRank",
    "issuer": "HackerRank",
    "description": "Demonstrated understanding of core Java concepts, OOP principles, inheritance, and standard libraries.",
    "issueDate": "Oct 26, 2024",
    "image": "/Images/Certificates/HackerRank/java_basic.jpg",
    "verifyUrl": "https://www.hackerrank.com/certificates/b73207f2402e"
  },
  {
    "id": "coursera-2",
    "title": "Programming for Everybody (Python)",
    "provider": "Coursera",
    "issuer": "University of Michigan",
    "description": "Foundational Python syntax, variables, loops, and computational problem-solving.",
    "issueDate": "Jan 17, 2024",
    "image": "/Images/Certificates/Coursera/Programming-for-Everybody-Getting-Started-wih-Python.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/S355YLDRVJZQ"
  },
  {
    "id": "coursera-14",
    "title": "Introduction to Hardware and Operating Systems",
    "provider": "Coursera",
    "issuer": "IBM",
    "description": "Computer hardware architecture, memory hierarchies, and Linux/Windows operating system basics.",
    "issueDate": "Mar 18, 2025",
    "image": "/Images/Certificates/Coursera/Introduction-to-Hardware-an-Operating-Systems.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/YU3I61UTQ94J"
  },
  {
    "id": "coursera-11",
    "title": "Foundations of Digital Marketing and E-commerce",
    "provider": "Coursera",
    "issuer": "Google",
    "description": "Google certificate covering customer acquisition funnels, analytics, and e-commerce fundamentals.",
    "issueDate": "Oct 27, 2024",
    "image": "/Images/Certificates/Coursera/Foundations-of-Digital-Marketing-and-E-commerce.png",
    "verifyUrl": "https://www.coursera.org/account/accomplishments/verify/3TXO600PGX3Q"
  },
  {
    "id": "hack-1",
    "title": "PromptWars x Catalyst — Top 150",
    "provider": "Hackathon",
    "issuer": "MnM (Makers Need More)",
    "description": "Top 150 finalist achievement for building Care Circle, an elderly care platform with Gemini AI assistant and medication reminders.",
    "issueDate": "Nov 15, 2026",
    "image": "/Images/Certificates/Hackathons/promptwars-catalyst.png",
    "verifyUrl": "https://github.com/CodeWithTanim/care-circle",
    "verifyLabel": "View Project"
  },
  {
    "id": "hack-4",
    "title": "Code Conqueror India 2026",
    "provider": "Hackathon",
    "issuer": "We Code Coders & inkloom",
    "description": "Built and shipped resource-share-platform, an institutional portal for managing campus equipment and labs.",
    "issueDate": "Oct 28–30, 2026",
    "image": "/Images/Certificates/Hackathons/code-conqueror-2026.jpg",
    "verifyUrl": "https://github.com/CodeWithTanim/resource-share-platform",
    "verifyLabel": "View Project"
  },
  {
    "id": "intern-3",
    "title": "2-Month Web Developer Internship",
    "provider": "Internship",
    "issuer": "Codec Technologies India",
    "description": "Official internship completion certificate (AICTE & ICAC Approved) for building full-stack e-commerce and LMS web platforms.",
    "issueDate": "Aug 31, 2026",
    "image": "/Images/Certificates/Internship/Web_Dev_Intern.jpg",
    "verifyUrl": "/Images/Certificates/Internship/Web_Dev_Intern.jpg",
    "verifyLabel": "View Certificate"
  },
  {
    "id": "intern-2",
    "title": "2-Month Cyber Security Internship",
    "provider": "Internship",
    "issuer": "Codec Technologies India",
    "description": "Official internship certificate for hands-on cryptography implementations, password hashing labs, and defensive simulations.",
    "issueDate": "Aug 31, 2025",
    "image": "/Images/Certificates/Internship/Cyber_Security_Intern.png",
    "verifyUrl": "/Images/Certificates/Internship/Cyber_Security_Intern.png",
    "verifyLabel": "View Certificate"
  },
  {
    "id": "intern-1",
    "title": "1-Month Python Developer Internship",
    "provider": "Internship",
    "issuer": "Codec Technologies India",
    "description": "Official internship completion certificate for building real-time stock analytics and NLP resume parsing tools in Python.",
    "issueDate": "Jul 10, 2025",
    "image": "/Images/Certificates/Internship/Python_Dev_Intern.png",
    "verifyUrl": "/Images/Certificates/Internship/Python_Dev_Intern.png",
    "verifyLabel": "View Certificate"
  }
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: 'Pursuing' | 'Completed';
  grade?: string;
  board?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Assam down town University",
    location: "Guwahati, Assam, India",
    period: "2023 – 2027",
    status: "Pursuing",
    grade: "Final Year (Pursuing)"
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Certificate (HSC / Grade 12) — Science",
    institution: "Bogura Cantonment Public School & College",
    location: "Bogura, Bangladesh",
    period: "2020 – 2022",
    status: "Completed",
    board: "Rajshahi Board",
    grade: "GPA 4.92 / 5.00"
  },
  {
    id: "edu-3",
    degree: "Secondary School Certificate (SSC / Grade 10) — Science",
    institution: "Bogura Zilla School",
    location: "Bogura, Bangladesh",
    period: "2018 – 2020",
    status: "Completed",
    board: "Rajshahi Board",
    grade: "GPA 5.00 / 5.00"
  }
];

export const ABOUT_ME = {
  eyebrow: "Background & Approach",
  heading: "From Database Design to Live Deployment",
  intro: [
    "I'm a final-year B.Tech CSE student at Assam down town University, originally from Bangladesh and based in Guwahati. I started with Python and cybersecurity, then moved into full-stack web development, which is where I now build most of my work.",
    "I like taking an idea from database design to a live deployed app. My recent projects, like FixMate and Care Circle, include authentication, payments or AI features, and I deploy them so people can actually try them.",
    "I'm looking for a junior full-stack role in a team where I can ship real features, get code reviews and grow as an engineer."
  ],
  facts: [
    { label: "Based in", value: "Guwahati, Assam" },
    { label: "Education", value: "B.Tech CSE, 2023–2027" },
    { label: "Languages", value: "English, Bengali, Hindi" },
    { label: "Focus", value: "Full-Stack Web, Python" },
    { label: "Status", value: "Open to full-time roles", accent: true }
  ]
};



