import {
  Layout, Palette, Braces, Layers, Smartphone, Server, Network, Plug, Database,
  Terminal, Workflow, Brain, Bot, Cpu, Lightbulb, Zap, Send, MessageCircle,
  RefreshCw, Wallet, GitBranch, Cloud, Rocket, Building2, Store, ShoppingBag,
  Sparkles, FileCode,
} from "lucide-react";

export const SITE = {
  name: "Agus Revansyah",
  nick: "Revan",
  studio: "RaesyaStudio",
  tagline: "Building Digital Experiences, One Idea at a Time.",
  location: "Nganjuk, Jawa Timur, Indonesia",
  website: "https://raesyastudio.my.id",
  instagram: "https://instagram.com/Agusrev17",
  tiktok: "https://www.tiktok.com/@Raesyastudio.id",
  whatsappNumber: "081947476866",
  whatsapp: "https://wa.me/6281947476866",
  whatsappRaw: "6281947476866",
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const ROLES = [
  "Web Developer",
  "Python Developer",
  "AI Enthusiast",
  "Automation Builder",
  "Digital Creator",
];

export const PRINCIPLES = [
  {
    title: "Learn by Building",
    text: "The fastest way to understand something is to make it real. Every project — big or small — is a lesson I can ship.",
  },
  {
    title: "Technology Should Solve Problems",
    text: "A feature is only worth building if it makes someone's work, business, or day a little easier.",
  },
  {
    title: "Creativity Meets Engineering",
    text: "Good products need both: the eye to make them feel right and the discipline to make them work.",
  },
  {
    title: "Always Exploring What's Next",
    text: "AI, automation, new tools — I like staying curious and trying things before they become obvious.",
  },
];

export const STATS = [
  { value: 5, suffix: "", label: "Projects & concepts" },
  { value: 6, suffix: "", label: "Skill areas" },
  { value: 9, suffix: "", label: "Studio services" },
];

export const SKILLS = [
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Interfaces that feel fast, look intentional, and work on every screen.",
    icon: Layout,
    items: [
      { name: "HTML", icon: FileCode, desc: "Semantic, accessible markup that search engines and screen readers understand." },
      { name: "CSS", icon: Palette, desc: "Modern layouts, motion and responsive systems without the bloat." },
      { name: "JavaScript", icon: Braces, desc: "The language behind every interaction on the web." },
      { name: "React JS", icon: Layers, desc: "Component-driven interfaces with clean, reusable architecture." },
      { name: "Responsive Web Design", icon: Smartphone, desc: "Layouts designed for each screen size — not just shrunk to fit." },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "The quiet layer that keeps products reliable.",
    icon: Server,
    items: [
      { name: "Node.js", icon: Server, desc: "JavaScript on the server for APIs, services and tooling." },
      { name: "Express.js", icon: Network, desc: "Lightweight routing and middleware for building web services." },
      { name: "REST API", icon: Plug, desc: "Clear, predictable endpoints that other apps can build on." },
      { name: "Database Integration", icon: Database, desc: "Connecting apps to the data they need to store and retrieve." },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    blurb: "Languages I use to turn repetitive work into scripts and systems.",
    icon: Terminal,
    items: [
      { name: "Python", icon: Terminal, desc: "My go-to for automation, bots, data handling and AI integrations." },
      { name: "JavaScript", icon: Braces, desc: "Used across frontend and backend work." },
      { name: "Automation Scripts", icon: Workflow, desc: "Small programs that take boring, repeated tasks off your plate." },
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    blurb: "Putting AI to work inside real products and workflows.",
    icon: Brain,
    items: [
      { name: "AI Agent", icon: Bot, desc: "Agents that can follow goals, use tools and complete multi-step tasks." },
      { name: "LLM Integration", icon: Cpu, desc: "Bringing language models into apps and services." },
      { name: "AI API Integration", icon: Plug, desc: "Connecting third-party AI services into a smooth user flow." },
      { name: "Prompt Engineering", icon: Lightbulb, desc: "Shaping instructions so models respond reliably and usefully." },
      { name: "AI-powered Automation", icon: Zap, desc: "Workflows that combine automation with AI decision-making." },
    ],
  },
  {
    id: "bots",
    title: "Bot Development",
    blurb: "Conversational interfaces that run services around the clock.",
    icon: Bot,
    items: [
      { name: "Telegram Bot", icon: Send, desc: "Bots with commands, menus and automated service flows on Telegram." },
      { name: "WhatsApp Bot", icon: MessageCircle, desc: "Automated conversations where most customers already are." },
      { name: "Automated Digital Services", icon: RefreshCw, desc: "Services that deliver results automatically, on demand." },
      { name: "Balance & Top-up Systems", icon: Wallet, desc: "User balances, top-ups and per-use deduction logic." },
      { name: "API Integration", icon: Plug, desc: "Hooking bots into external platforms and providers." },
    ],
  },
  {
    id: "workflow",
    title: "Development Workflow",
    blurb: "How I build, ship and keep things running — even with limited gear.",
    icon: GitBranch,
    items: [
      { name: "Git & GitHub", icon: GitBranch, desc: "Version control for tracking changes and shipping with confidence." },
      { name: "Linux Environment", icon: Terminal, desc: "Comfortable working from the command line." },
      { name: "Mobile-based Development Workflow", icon: Smartphone, desc: "Building and shipping from a phone — a workflow shaped by constraints." },
      { name: "Cloudflare Tunnel", icon: Cloud, desc: "Exposing local services securely without opening ports." },
      { name: "VPS Deployment", icon: Rocket, desc: "Getting projects online on virtual private servers." },
      { name: "Server Management", icon: Server, desc: "Keeping services running, monitored and tidy." },
    ],
  },
];

/* status: "Project" | "In Development" | "Concept"  — adjust freely as projects evolve. */
export const PROJECTS = [
  {
    id: "raesya",
    name: "RaesyaStudio",
    category: "Digital Studio",
    status: "Project",
    kind: "featured",
    summary: "A personal digital studio offering website development, bots, and AI-powered solutions.",
    features: [
      "Website development for individuals, small businesses and brands",
      "Telegram and WhatsApp bot development",
      "AI agents and automation systems",
      "Educational content under the RaesyaStudio.id name",
    ],
    tags: ["Websites", "Bots", "AI Solutions"],
    url: "https://raesyastudio.my.id",
  },
  {
    id: "aletha",
    name: "Aletha Beauty",
    category: "Business System",
    status: "Project",
    kind: "featured",
    summary: "A digital system for a nail salon business — a custom website combined with a Telegram bot for daily operations.",
    features: [
      "Custom website",
      "Telegram bot",
      "Reservation system",
      "Queue management",
      "Therapist assignment",
      "Notifications and operational coordination",
    ],
    tags: ["Custom Website", "Telegram Bot"],
    url: "https://alethabeauty.online",
    image: "/images/aletha-beauty.jpg",
    imageAlt: "Screenshot of the Aletha Beauty website: salon hero section and treatment pricelist",
  },
  {
    id: "cinemora",
    name: "Cinemora Bot",
    category: "Telegram Bot",
    status: "In Development",
    kind: "scroll",
    summary: "A Telegram bot project for AI content generation, with a built-in credit system.",
    features: [
      "AI image generation",
      "AI video generation",
      "User balance system",
      "Balance top-up",
      "Balance deduction on each generation",
      "Third-party API integration",
    ],
    tags: ["Telegram Bot", "AI Generation", "Third-party API"],
  },
  {
    id: "gajah",
    name: "Gajah Tani",
    category: "AgriTech Platform",
    status: "Concept",
    kind: "scroll",
    summary: "A digital platform concept built around one vision: “Semua kebutuhan petani dalam satu aplikasi.” (All a farmer needs, in one app.)",
    features: [
      "Digitalization of agriculture",
      "Information and everyday needs of farmers",
      "Use of AI technology",
      "Growing a digital farming ecosystem",
    ],
    tags: ["AI", "Agriculture"],
  },
  {
    id: "vanmanager",
    name: "VanManager",
    category: "Server Dashboard",
    status: "Concept",
    kind: "scroll",
    summary: "A concept for a dashboard that monitors and manages services running on a local server.",
    features: [
      "Port monitoring",
      "Information on running services",
      "CPU monitoring",
      "Server dashboard",
      "Managing multiple local services",
    ],
    tags: ["Monitoring", "Local Server"],
  },
];

export const SERVICES = [
  { name: "Website Company Profile", icon: Building2, text: "A credible home for your brand, built to be found." },
  { name: "Website UMKM", icon: Store, text: "Affordable, practical sites for small and local businesses." },
  { name: "Landing Page", icon: Layout, text: "One focused page designed to convert." },
  { name: "Online Store", icon: ShoppingBag, text: "Sell products online with a smooth buying flow." },
  { name: "Telegram Bot", icon: Send, text: "Automate service, orders and support on Telegram." },
  { name: "WhatsApp Bot", icon: MessageCircle, text: "Automated conversations on WhatsApp." },
  { name: "AI Agent", icon: Bot, text: "Agents that handle multi-step work for you." },
  { name: "Automation System", icon: Workflow, text: "Replace repetitive manual work with systems." },
  { name: "Custom Digital Solutions", icon: Sparkles, text: "Got something unusual? Let's design it." },
];

export const JOURNEY = [
  { title: "The Spark", text: "It started with curiosity about technology and how programs actually work.", detail: "Nothing fancy — just the urge to understand how things on a screen are made, and to try making them myself." },
  { title: "Python & JavaScript", text: "I began learning Python and JavaScript, one small experiment at a time.", detail: "Learning by doing, often with limited equipment, and building the habit of figuring things out independently." },
  { title: "Exploring the Web", text: "Websites became the first real canvas for turning ideas into something visible.", detail: "From layouts and responsiveness to interaction — learning how design and code shape each other." },
  { title: "Bots & Automation", text: "I started building bots and automation systems that run on their own.", detail: "Telegram bots, automated services and systems that handle balances, requests and routine work." },
  { title: "AI Agents & Integration", text: "Discovering AI agents and integrating AI into real workflows.", detail: "Connecting AI services into products — and exploring how agents can complete tasks, not just answer questions." },
  { title: "Building RaesyaStudio", text: "RaesyaStudio became the home for everything I build and offer.", detail: "A studio for helping individuals, small businesses and brands bring their ideas into digital form." },
  { title: "Sharing What I Learn", text: "I began sharing technology knowledge through educational content.", detail: "Python from scratch, beginner programming, AI for productivity and more — on TikTok and Instagram." },
  { title: "Python & AI Classes", text: "Developing hands-on classes for learning Python and AI.", detail: "Practice-first learning: build something real while you learn the concepts behind it." },
];

export const EDUCATION = [
  { period: "2003 – 2009", title: "SDN Kerep Kidul II", note: "Elementary school" },
  { period: "2009 – 2012", title: "SMPN 4 Nganjuk", note: "Junior high school" },
  { period: "2012 – 2015", title: "SMK Muhammadiyah 3", note: "Vocational high school" },
  { period: "2016 – 2020", title: "Universitas Negeri Malang", note: "Computer field of study" },
];

export const EXPERIENCE = [
  { period: "2021 – 2022", title: "PT Royal Express Indonesia", note: "Work experience" },
];

export const CONTENT_TOPICS = [
  "Learn Python from scratch",
  "Programming for beginners",
  "AI for productivity",
  "AI Agents",
  "Website development",
  "Telegram bots",
  "Tech & digital entrepreneurship",
];

export const PROJECT_TYPES = [
  "Website Company Profile",
  "Website UMKM",
  "Landing Page",
  "Online Store",
  "Telegram Bot",
  "WhatsApp Bot",
  "AI Agent",
  "Automation System",
  "Custom Digital Solution",
  "Collaboration / Other",
];
