export const profile = {
  name: "Chamara Janith Abeyrathna",
  shortName: "Chamara Abeyrathna",
  handle: "@ChamaraJanith",
  roleBadge: "Intern @ Global Cooperation • SLIIT Y3S2 (GPA 3.44)",
  location: "Maharagama / Colombo, Sri Lanka",
  coordinates: "6.9271° N, 79.8612° E",
  email: "chamarajabeyrathna@gmail.com",
  github: "https://github.com/ChamaraJanith",
  linkedin: "https://www.linkedin.com/in/chamara-janith-43b7a8430/",
  typingRoles: [
    "Software Engineering Intern @ Global Cooperation (Pvt) Ltd",
    "Year 3 Software Engineering Undergraduate @ SLIIT (GPA 3.44)",
    "Microservices • Docker & Kubernetes • RabbitMQ • Gemini AI",
    "Disaster-Tech & Real-Time Full-Stack (Socket.IO • Leaflet • Three.js)",
    "Mobile & IoT Builder • React Native • Kotlin • ESP32",
  ],
  summary:
    "Engineering production web applications, cloud-ready microservices, tactical GIS platforms, and ESP32 IoT ecosystems — turning complex distributed architecture into resilient, human-centered systems.",
};

export const navLinks = [
  { id: "about", title: "Profile" },
  { id: "experience", title: "Journey" },
  { id: "work", title: "Flagships" },
  { id: "skills", title: "Arsenal" },
  { id: "contact", title: "Uplink" },
];

export const heroStats = [
  { label: "SLIIT GPA", value: 3.44, decimals: 2, suffix: "/4.0", color: "#00F0FF" },
  { label: "Flagship Builds", value: 4, decimals: 0, suffix: "+", color: "#10B981" },
  { label: "Microservices", value: 9, decimals: 0, suffix: " Pods", color: "#818CF8" },
  { label: "Tests Verified", value: 593, decimals: 0, suffix: "/593", color: "#F59E0B" },
];

export const pillars = [
  {
    category: "Experience",
    tag: "PRODUCTION ENGINEERING",
    accent: "#00F0FF",
    title: "Software Engineering Intern",
    org: "Global Cooperation (Private) Limited",
    period: "Jul 2026 – Present • On-site (Maharagama)",
    description:
      "Building production web applications with JavaScript and modern full-stack engineering workflows in an enterprise delivery environment.",
    highlights: ["Production Web Apps", "Full-Stack JS", "Agile Workflows"],
  },
  {
    category: "Education",
    tag: "ACADEMIC FOUNDATION",
    accent: "#10B981",
    title: "Software Engineering Undergraduate",
    org: "SLIIT (Sri Lanka Institute of Information Technology)",
    period: "2024 – Present • Year 3, Semester 2 • GPA 3.44/4.00",
    description:
      "Focused on Database Development, SQL, Software Architecture, Distributed Systems, and Automated Testing across team-driven capstones.",
    highlights: ["GPA 3.44 / 4.00", "Software Architecture", "Automated QA"],
  },
  {
    category: "Events & Community",
    tag: "RAPID PROTOTYPING",
    accent: "#F59E0B",
    title: "Mini Hackathon ’26",
    org: "MS Club of SLIIT",
    period: "2026 Participant • Rapid Prototyping",
    description:
      "Collaborated under tight sprint deadlines to ship working prototypes from scratch — \"It started with an idea. It ended with innovation.\"",
    highlights: ["Sprint Prototyping", "Team Collaboration", "Innovation"],
  },
];

export const services = [
  {
    title: "Distributed Microservices",
    subtitle: "API Gateways, RabbitMQ, Docker & K8s",
    description:
      "Designing database-per-service architectures with graceful degradation, event buses, and containerized deployments.",
    accent: "#00F0FF",
    code: "ARCH // 01",
  },
  {
    title: "Real-Time Full-Stack & GIS",
    subtitle: "React, Vue, Socket.IO, Leaflet & Three.js",
    description:
      "Engineering live telemetry dashboards, geospatial conflict/shelter mapping, and immersive WebGL interfaces.",
    accent: "#10B981",
    code: "FULLSTACK // 02",
  },
  {
    title: "Mobile & Hardware IoT",
    subtitle: "React Native, Kotlin, Clean Arch & ESP32",
    description:
      "Connecting mobile accessibility apps with physical ESP32 C++ alert devices, sensors, and real-time GPS streams.",
    accent: "#F59E0B",
    code: "IOT & MOBILE // 03",
  },
  {
    title: "AI & Automated QA",
    subtitle: "Gemini AI, Tesseract OCR, Jest & Artillery",
    description:
      "Integrating generative AI & OCR pipelines backed by 593+ automated unit/integration tests and load verification.",
    accent: "#818CF8",
    code: "AI & QA // 04",
  },
];

export const certifications = [
  {
    title: "Azure Data Engineer Associate (DP-203)",
    company_name: "Microsoft / Udemy",
    date: "Dec 2025",
    accent: "#38BDF8",
    points: ["Data engineering on Azure", "Data pipelines & ETL", "Big data analytics"],
  },
  {
    title: "Introduction to Generative AI",
    company_name: "Google",
    date: "Sep 2025",
    accent: "#818CF8",
    points: ["Large language models", "Prompt engineering", "Ethical AI implementation"],
  },
  {
    title: "Python for Beginners",
    company_name: "University of Moratuwa",
    date: "Sep 2025",
    accent: "#10B981",
    points: ["Python fundamentals", "Data structures & functions", "Object-Oriented Programming"],
  },
  {
    title: "Career Essentials in Software Development",
    company_name: "Microsoft & LinkedIn",
    date: "Jul 2025",
    accent: "#00F0FF",
    points: ["Programming fundamentals", "SDLC methodologies", "Version control & debugging"],
  },
  {
    title: "AI/ML Engineer — Stage 1 & 2",
    company_name: "SLIIT",
    date: "2025",
    accent: "#F59E0B",
    points: ["Deep learning architectures", "Neural networks", "Model optimization"],
  },
  {
    title: "AI for Business Professionals",
    company_name: "HP LIFE",
    date: "2025",
    accent: "#F43F5E",
    points: ["AI implementation strategies", "Business transformation", "Ethical AI usage"],
  },
];

export const flagships = [
  {
    id: "nexuscare",
    indexLabel: "01",
    name: "NexusCare",
    subtitle: "Cloud-Ready Healthcare Microservices Platform",
    tagline:
      "Distributed telemedicine ecosystem across 9 containerized services (API Gateway + 8 domain microservices).",
    accent: "#00F0FF",
    telemetryType: "microservices",
    metrics: [
      { label: "Services", value: "9 Pods" },
      { label: "Pattern", value: "DB-per-Svc" },
      { label: "Orchestration", value: "K8s + RabbitMQ" },
    ],
    description:
      "Engineered with a database-per-service pattern on MongoDB Atlas, asynchronous RabbitMQ messaging, Socket.IO real-time appointment slot updates, Google Gemini AI symptom checking, Jitsi Meet video consultations, PayHere online payments, jsPDF prescription & revenue reports, and automated Twilio + Nodemailer alerts.",
    highlights: [
      "Graceful Degradation: Doctor schedule reads fall back to doctor-service snapshots; patient appointments fall back to payment-service snapshots if appointment-service goes down.",
      "Role-Based Portals & Docs: Dedicated Patient, Doctor, and Admin workflows with jsPDF prescription and revenue report generation.",
      "Production Kubernetes: Isolated nexuscare namespace with NodePort :30080, resource quotas, RBAC, ConfigMaps/Secrets, and /health & /ready liveness/readiness probes.",
    ],
    architectureDiagram: `Frontend (Vue 3 / Quasar v2 + Pinia + Three.js / GSAP) :9000
                     │
                     ▼
        API Gateway (Express Proxy + CORS) :8080
  ┌────────┬────────┬────────┬────────┬────────┬────────┬────────┐
  ▼        ▼        ▼        ▼        ▼        ▼        ▼        ▼
:5001    :5002    :5003    :5004    :5005    :5006    :5007    :5009
User    Doctor    Appt       AI     Video   Notif     Fee     Payment
(JWT)   (Media) (Socket)  (Gemini) (Jitsi) (Twilio) (Hosp.)  (PayHere)
  └────────┴────────┴────────┴────────┴────────┴────────┴────────┘
                         │                │
                    MongoDB Atlas     RabbitMQ :5672
                (DB-per-Service)    (Async Event Bus)`,
    tags: [
      "Vue 3 + Quasar v2",
      "Microservices",
      "API Gateway :8080",
      "RabbitMQ",
      "Kubernetes",
      "Docker Compose",
      "Gemini AI",
      "Socket.IO",
      "PayHere",
    ],
    links: [
      { label: "GitHub Profile", url: "https://github.com/ChamaraJanith", primary: false },
    ],
  },
  {
    id: "climora",
    indexLabel: "02",
    name: "Climora",
    subtitle: "Disaster Management & Climate Education Ecosystem",
    tagline:
      "Full-stack emergency coordination platform uniting shelter tracking, live incident reporting, and climate education.",
    accent: "#38BDF8",
    telemetryType: "geospatial",
    metrics: [
      { label: "Auth", value: "OAuth 2.0 + JWT" },
      { label: "Realtime", value: "Socket.IO + GIS" },
      { label: "Load Tested", value: "Artillery + Jest" },
    ],
    description:
      "Built with strict role-based access control, JWT + Google OAuth 2.0, live Socket.IO data flows, Leaflet.js geospatial mapping, Three.js visuals, OpenWeatherMap & NewsData.io APIs, and tested end-to-end with Jest, Supertest, and Artillery load testing.",
    ownershipTitle: "My Core Ownership — Content & Learning Experience",
    highlights: [
      "Educational Articles Module: Disaster-specific categorization, full search and filtering workflows, and embedded related YouTube videos for multimedia preparedness learning.",
      "Linked MCQ Quiz Engine: Article-connected assessments supporting pass criteria, dynamic scoring, and detailed post-attempt feedback.",
      "Emergency Preparedness Checklists: Item-by-item readiness tracking tailored across different disaster types.",
      "Climate News Integration: Filtered NewsData.io feeds surfacing relevant climate updates alongside OpenWeatherMap telemetry.",
    ],
    tags: [
      "React + Vite + Tailwind",
      "Leaflet.js + Three.js",
      "Google OAuth 2.0",
      "Socket.IO",
      "OpenWeatherMap",
      "NewsData.io",
      "Jest • Supertest • Artillery",
    ],
    links: [
      { label: "Live Demo", url: "https://lnkd.in/ggdSzTFR", primary: true },
      { label: "Source Code", url: "https://lnkd.in/gDQSSDVH", primary: false },
    ],
  },
  {
    id: "wildguard",
    indexLabel: "03",
    name: "WildGuard",
    subtitle: "Tactical Wildlife Conservation & Anti-Poaching System",
    tagline:
      "Enterprise-grade DWC Sri Lanka tactical platform (Udawalawe & wildlife sanctuaries) • SE3070 Group_041.",
    accent: "#10B981",
    telemetryType: "tactical",
    metrics: [
      { label: "Automated Tests", value: "593 / 593" },
      { label: "Test Suites", value: "13 Passing" },
      { label: "Architecture", value: "Clean + SOLID" },
    ],
    description:
      "Engineered on Clean Layered Architecture (Routes → Controllers → Services → DB) and SOLID principles across 4 portals (Park Manager, Wildlife Officer, CLO, Community) backed by Supabase PostgreSQL and Leaflet GIS.",
    ownershipTitle: "My Core Ownership — UC03 (Coordinate Human-Wildlife Conflict Response)",
    highlights: [
      "Report Triage Queue & Coordinate Validation: Real-time intake with coordinate verification and clarification workflows.",
      "Explainable Priority Scoring & Ranger Dispatch: Proximity and workload-aware ranger dispatch engine.",
      "Offline-Aware Telemetry & Closure Auditing: Last Known Location tracking with strict closure audit trails.",
    ],
    testBreakdown: [
      { uc: "UC01", focus: "Risk-Based Patrol Planning & Heuristics Engine", tests: 65, status: "Passed" },
      { uc: "UC02", focus: "Camera-Trap Evidence Triage & Threat Escalation", tests: 104, status: "Passed" },
      { uc: "UC03", focus: "Human-Wildlife Conflict Response (My Module)", tests: 19, status: "Passed", mine: true },
      { uc: "UC04", focus: "Park-Specific Monitoring Rules & Conflict Check", tests: 405, status: "Passed" },
    ],
    tags: [
      "React 19 + Vite",
      "Express 5",
      "Supabase PostgreSQL",
      "Leaflet GIS",
      "Clean Architecture",
      "593/593 Jest + Supertest",
    ],
    links: [
      { label: "Repository (CSSE_ASSIGNMENT_2)", url: "https://github.com/ChamaraJanith/CSSE_ASSIGNMENT_2", primary: true },
    ],
  },
  {
    id: "moreable",
    indexLabel: "04",
    name: "MoreAble",
    subtitle: "Inclusive Smart Public Bus Transit & IoT Platform",
    tagline:
      "Multi-role mobile, web, and ESP32 hardware accessibility ecosystem for disabled & elderly passengers.",
    accent: "#F59E0B",
    telemetryType: "iot",
    metrics: [
      { label: "Ecosystem", value: "4 Role Pillars" },
      { label: "Hardware", value: "ESP32 + C++" },
      { label: "Concessions", value: "15% / 20% Auto" },
    ],
    description:
      "Connects 4 transit pillars — Passenger (priority seat/wheelchair bay booking, guardian pairing, QR tickets, automated 15% elderly / 20% disabled fare concessions, voice-guided stop reminders), Guardian (zero-install live web GPS tracking & safety alerts), Bus Crew (assistance alerts, QR scanning, walk-in ticketing, live GPS broadcast), and Admin (live emergency dispatch, fleet/fare management, photo-backed accessibility reports).",
    ownershipTitle: "Hardware IoT Emergency Unit (ESP32 Firmware & Telemetry)",
    highlights: [
      "Physical ESP32 Emergency Alert Device: Custom C++ firmware integrating hardware push button, 16×2 I2C LCD display, and DFPlayer Mini audio alarm.",
      "Backend API Hooks & Guardian Alerts: Real-time hardware trigger dispatch to backend APIs with automated SMTP guardian email notifications.",
      "Feature-Sliced Design (FSD): Built with React Native + Expo, TypeScript, Firebase/Firestore, and Jest regression suites.",
    ],
    tags: [
      "React Native + Expo",
      "TypeScript + FSD",
      "Firebase + Firestore",
      "ESP32 + C++ IoT",
      "DFPlayer + 16×2 LCD",
      "Jest Regression",
    ],
    links: [
      { label: "GitHub Profile", url: "https://github.com/ChamaraJanith", primary: false },
    ],
  },
];

export const selectedProjects = [
  {
    name: "Heal-X",
    kicker: "SLIIT Y2 ITP • MERN + PYTHON OCR + TELEMEDICINE",
    category: "Full-Stack & AI",
    accent: "#00F0FF",
    description:
      "Full digital hospital ecosystem featuring smart patient onboarding, specialist booking, clinician diagnosis & digital prescriptions, AI Chatbot + video consultations, and a custom Python (FastAPI + Tesseract) OCR digitization service.",
    tags: ["MERN Stack", "FastAPI", "Tesseract OCR", "Telemedicine"],
    url: "https://github.com/ChamaraJanith",
  },
  {
    name: "Cinemaverse",
    kicker: "FULL-STACK + GENERATIVE AI",
    category: "Full-Stack & AI",
    accent: "#818CF8",
    description:
      "MERN stack movie discovery platform integrated with Google Gemini AI for intelligent, context-aware film recommendations and tailored exploration.",
    tags: ["MERN", "Gemini AI", "REST API", "Tailwind"],
    url: "https://github.com/ChamaraJanith/Cinemaverse",
  },
  {
    name: "Glucose Tracker",
    kicker: "NATIVE ANDROID + CLEAN ARCHITECTURE",
    category: "Mobile & IoT",
    accent: "#10B981",
    description:
      "Native Android health-monitoring application engineered with Clean Architecture and OCR-powered lab reading extraction.",
    tags: ["Kotlin", "Android", "Clean Architecture", "OCR"],
    url: "https://github.com/ChamaraJanith",
  },
  {
    name: "Professional Chess",
    kicker: "REAL-TIME MULTIPLAYER SYSTEMS",
    category: "Full-Stack & AI",
    accent: "#38BDF8",
    description:
      "Low-latency multiplayer chess platform powered by bidirectional WebSocket synchronization using React and Node.js.",
    tags: ["React", "Node.js", "WebSockets", "Real-Time"],
    url: "https://github.com/ChamaraJanith",
  },
  {
    name: "GameHub",
    kicker: "NATIVE ANDROID + UNIT TESTING",
    category: "Mobile & IoT",
    accent: "#F43F5E",
    description:
      "Android gaming discovery hub built around MVVM architecture, Retrofit networking, and automated unit test coverage.",
    tags: ["Kotlin", "MVVM", "Retrofit", "JUnit5"],
    url: "https://github.com/ChamaraJanith",
  },
  {
    name: "Smart Logistics & Inventory Optimizer",
    kicker: "IN DESIGN • R&D PROPOSAL",
    category: "R&D",
    accent: "#F59E0B",
    description:
      "Unified supply-chain concept combining geospatial delivery route optimization, live fleet monitoring, and predictive demand-based inventory control to minimize fuel waste, stockouts, and overstocking.",
    tags: ["Geospatial Routing", "Predictive Inventory", "Fleet Telemetry", "In Design"],
    url: "https://github.com/ChamaraJanith",
  },
];

export const techCategories = [
  {
    id: "all",
    label: "All Systems",
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
  },
  {
    id: "backend",
    label: "Backend, Data & IoT",
  },
  {
    id: "cloud",
    label: "Cloud, QA & AI",
  },
];

export const technologies = [
  // Frontend & Mobile
  {
    name: "React / RN",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    accent: "#38BDF8",
  },
  {
    name: "Vue 3 + Quasar",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    accent: "#10B981",
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    accent: "#38BDF8",
  },
  {
    name: "JavaScript",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    accent: "#F59E0B",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    accent: "#00F0FF",
  },
  {
    name: "Vite",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    accent: "#818CF8",
  },
  {
    name: "Three.js",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg",
    accent: "#FFFFFF",
    invertDark: true,
  },
  {
    name: "Kotlin",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    accent: "#818CF8",
  },
  {
    name: "Android",
    category: "frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    accent: "#10B981",
  },
  // Backend, Data & IoT
  {
    name: "Node.js",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    accent: "#10B981",
  },
  {
    name: "Express",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    accent: "#FFFFFF",
    invertDark: true,
  },
  {
    name: "Python",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    accent: "#38BDF8",
  },
  {
    name: "FastAPI",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    accent: "#00F0FF",
  },
  {
    name: "Java",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    accent: "#F59E0B",
  },
  {
    name: "C++ / ESP32",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    accent: "#F43F5E",
  },
  {
    name: "PostgreSQL",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    accent: "#38BDF8",
  },
  {
    name: "MongoDB",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    accent: "#10B981",
  },
  {
    name: "RabbitMQ",
    category: "backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg",
    accent: "#F97316",
  },
  // Cloud, QA & AI
  {
    name: "AWS",
    category: "cloud",
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 40'%3E%3Ctext x='32' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='800' font-size='18' fill='%23FFFFFF'%3EAWS%3C/text%3E%3Cpath d='M12 27c12 8 28 8 40 0' fill='none' stroke='%23FF9900' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M48 24l5 3-3 5' fill='none' stroke='%23FF9900' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
    accent: "#FF9900",
  },
  {
    name: "Docker",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    accent: "#0EA5E9",
  },
  {
    name: "Kubernetes",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    accent: "#38BDF8",
  },
  {
    name: "Firebase",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    accent: "#F59E0B",
  },
  {
    name: "Supabase",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    accent: "#10B981",
  },
  {
    name: "Jest",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
    accent: "#F43F5E",
  },
  {
    name: "Vitest",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    accent: "#10B981",
  },
  {
    name: "Selenium",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg",
    accent: "#10B981",
  },
  {
    name: "Postman",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    accent: "#F97316",
  },
  {
    name: "GitHub Actions",
    category: "cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
    accent: "#00F0FF",
  },
];

export const ecosystemBadges = [
  "AWS Cloud",
  "RabbitMQ",
  "Quasar v2",
  "Expo",
  "Zustand • Pinia",
  "Mongoose",
  "Leaflet.js GIS",
  "Three.js • GSAP",
  "Socket.IO",
  "Google OAuth 2.0",
  "JWT",
  "Artillery",
  "Supertest",
  "Cloudinary",
  "OpenWeatherMap",
  "NewsData.io",
  "ESP32 Firmware",
  "Gemini AI",
  "Tesseract OCR",
  "PayHere",
  "Twilio",
  "Jitsi Meet",
  "jsPDF",
  "Clean Arch • FSD",
];
