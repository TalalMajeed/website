// Every project worth showing, newest first. Seeded from public GitHub repos
// (descriptions as written there) plus work projects from the CV.
export type Project = {
  name: string;
  summary: string;
  year: number;
  tags: string[];
  repo?: string;
  live?: string;
  featured?: boolean;
};

const gh = (name: string) => `https://github.com/TalalMajeed/${name}`;

export const PROJECTS: Project[] = [
  { name: "Typing Game", summary: "A typing game built with SFML in C++.", year: 2026, tags: ["C++", "SFML"], repo: gh("typing-game") },
  { name: "HR Portal", summary: "HR portal for du.edu.pk.", year: 2026, tags: ["TypeScript"], repo: gh("hr-portal") },
  { name: "Revive", summary: "Web software that predicts delays in construction projects.", year: 2026, tags: ["TypeScript", "Prediction"], repo: gh("revive"), featured: true },
  { name: "Oracis AI", summary: "AI-powered platform connecting companies and people looking for professional opportunities.", year: 2026, tags: ["TypeScript", "AI"], repo: gh("oracis-ai"), featured: true },
  { name: "NUST Orientation 26", summary: "The official website for NUST Orientation 26.", year: 2026, tags: ["TypeScript", "Next.js"], repo: gh("orientation-web"), live: "https://orientation-web-ten.vercel.app", featured: true },
  { name: "Majeed Builders", summary: "Front page website for Majeed Builders.", year: 2026, tags: ["TypeScript"], repo: gh("majeed-builders"), live: "https://majeed-builders.vercel.app" },
  { name: "NUST Handbook Chatbot", summary: "A chatbot pipeline over the NUST student handbook.", year: 2026, tags: ["Python", "RAG", "LLM"], repo: gh("handbook"), featured: true },
  { name: "Python Practice", summary: "A self-hosted platform for Python practice questions.", year: 2026, tags: ["TypeScript"], repo: gh("quiz-platform"), live: "https://python-practice-ebon.vercel.app" },
  { name: "Dr. Tariq Majeed", summary: "Web portfolio for my father.", year: 2026, tags: ["TypeScript"], repo: gh("dr-tariq-majeed"), live: "https://dr-tariq-majeed.vercel.app" },
  { name: "MRE Logistics", summary: "Business website for M Rafique Enterprises.", year: 2026, tags: ["TypeScript"], repo: gh("mre-logistics"), live: "https://mre-logistics.vercel.app" },
  { name: "NUST Olympiad Platform", summary: "Registration platform with 3,000+ registrations and integrated payments, AI passport-photo validation and automated invoices.", year: 2026, tags: ["Next.js", "Payments", "AI"], repo: gh("olympiad-web"), live: "https://olympiad.nust.edu.pk", featured: true },
  { name: "Blockchain Voting", summary: "A voting system powered by Ethereum smart contracts.", year: 2026, tags: ["TypeScript", "Ethereum"], repo: gh("blockchain-voting"), featured: true },
  { name: "IRIS voice assistant (Qureos)", summary: "Voice AI that helps job seekers find work: speech-to-text, LLM and text-to-speech on LiveKit, Twilio calls and RAG over hiring data.", year: 2025, tags: ["Python", "LiveKit", "RAG"], featured: true },
  { name: "Rave Music", summary: "A music streaming web app built with React.", year: 2025, tags: ["TypeScript", "React"], repo: gh("rave-music") },
  { name: "Bolt Conferencing", summary: "Meetings and chat over WebRTC and WebSockets.", year: 2025, tags: ["TypeScript", "WebRTC"], repo: gh("bolt-conferencing"), featured: true },
  { name: "Space Invaders", summary: "A game written in C++.", year: 2025, tags: ["C++"], repo: gh("space-invaders") },
  { name: "Convo Note", summary: "An AI web app that takes information from patients.", year: 2025, tags: ["Python", "AI"], repo: gh("convo-note"), featured: true },
  { name: "Quiz Generator", summary: "A full-stack quiz app on Java Spring Boot.", year: 2025, tags: ["Java", "Spring Boot", "Vue"], repo: gh("quiz-generator") },
  { name: "SpotIt (Objectual Systems)", summary: "Merchandising app with barcode shelf scanning, on Google Play (100+ downloads).", year: 2024, tags: ["Mobile"] },
  { name: "NeuroFlow AI", summary: "A backend API for building dynamic workflows with generative AI tools.", year: 2024, tags: ["Python", "GenAI"], repo: gh("neuroflow-ai"), live: "https://neuro-flow-ai.vercel.app", featured: true },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured).slice(0, 6);
