export const site = {
  name: "Aditya Singh",
  brand: "ADITYA",
  role: "AI/ML Engineer",
  university: "Galgotias University",
  description:
    "Portfolio of Aditya Singh, AI/ML engineer and Computer Science student at Galgotias University.",
  tagline:
    "I build intelligent systems and meaningful digital experiences — from LLM apps and AI agents to full-stack products.",
  roles: ["Competitive Programmer", "AI Systems Builder", "Full-Stack Developer"],
  github: "https://github.com/MrAditya-Singh",
  resume:
    "https://drive.google.com/file/d/1pLyQ_sQh9qcFgpgq0Xy6jeFtubPWJB9n/view?usp=drive_link",
  /** Optional. Leave "" to hide the LinkedIn button / email form. */
  linkedin: "",
  email: "",
};

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Achievements", id: "achievements" },
  { label: "Contact", id: "contact" },
] as const;

export type PortfolioTab = (typeof nav)[number]["label"];

export type SkillGroup = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    subtitle: "Core programming & problem solving",
    items: ["Python", "C++", "Java", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    subtitle: "Web & cross-platform interfaces",
    items: ["React", "Flutter"],
  },
  {
    id: "backend-cloud",
    index: "03",
    title: "Backend & Cloud",
    subtitle: "APIs, databases & developer tooling",
    items: ["Node.js", "FastAPI", "REST APIs", "Supabase", "Firebase", "Git", "GitHub"],
  },
  {
    id: "ai-ml",
    index: "04",
    title: "AI / ML",
    subtitle: "Models, NLP & generative AI systems",
    items: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "LLMs", "Hugging Face"],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  features: string[];
  gradient: string;
  image?: string;
  imageFit?: "contain" | "cover-top";
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "Swasthya",
    gradient: "linear-gradient(135deg,#0f766e,#10b981)",
    image: "/projects/swasthya.jpeg",
    imageFit: "cover-top",
    github: "https://github.com/MrAditya-Singh/Swasthya",
    description:
      "A healthcare platform for hospital discovery, appointment booking, QR-based booking and appointment management.",
    tags: ["Healthcare", "QR Booking", "Full-stack"],
    features: ["Hospital discovery", "Appointment booking", "QR-based booking", "Appointment management"],
  },
  {
    name: "Athletix",
    gradient: "linear-gradient(135deg,#7c2d12,#f97316)",
    image: "/projects/athletix.png",
    imageFit: "contain",
    github: "https://github.com/MrAditya-Singh/Athletix-2.0",
    description:
      "An AI-powered sports talent assessment platform that aims to democratize sports assessment using computer vision and machine learning.",
    tags: ["Computer Vision", "ML", "Sports"],
    features: ["Talent assessment with computer vision", "ML-driven evaluation", "Accessible sports assessment"],
  },
  {
    name: "Eitan Pro",
    gradient: "linear-gradient(135deg,#312e81,#8b5cf6)",
    image: "/projects/eitan-pro.png",
    imageFit: "contain",
    github: "https://github.com/MrAditya-Singh/Eitan-Pro",
    description:
      "An AI-powered cooking assistant that uses the Gemini API to give cooking-related recommendations.",
    tags: ["Gemini API", "GenAI", "Assistant"],
    features: ["Cooking recommendations", "Powered by Gemini API"],
  },
];

export const achievements: { kicker: string; title: string; body?: string; list?: string[] }[] = [
  { kicker: "Hackathon", title: "Smart India Hackathon", body: "National-level hackathon participation and achievements." },
  { kicker: "Gen-AI Hackathon", title: "First Runner-Up", body: "Recognized as First Runner-Up with the project HealthNexus." },
  { kicker: "Galgotias University", title: "Internal Hackathon Winner", body: "Won the university's internal hackathon." },
  { kicker: "Problem solving", title: "Competitive Programming", body: "Competitive programming achievements and regular problem-solving practice." },
  {
    kicker: "Leadership · Galgotias Tech Council",
    title: "AI Club Head",
    list: ["Building a community around AI & ML", "Organizing AI/ML activities", "Driving technical initiatives"],
  },
];
