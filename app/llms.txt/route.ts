import { EMAIL, PROFILES, RESUME_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// llms.txt: a plain summary that AI answer engines can quote without parsing the page.
export const dynamic = "force-static";

const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Talal Majeed is a software engineer from Pakistan working in DevOps, cloud infrastructure and applied AI, and a Computer Science student at NUST Islamabad (class of 2027).

## Experience

- Software Engineer, Codedevza AI (United Kingdom, remote, part-time; https://codedevza.com/), September 2026 to present. Works on Wastify AI (https://wastify.co.uk/), a waste-management platform: reworked the UI, built analytics, in-app support and user manuals, and sped the system up with query optimization.
- Software & DevOps Engineer, Data Pulse Technologies (Ireland, remote contract), March to August 2026. Ran the production Azure Kubernetes cluster for banking software; cut PBT Gateway costs by 30%; built logging and monitoring with Grafana, Loki, Promtail and Prometheus; Jenkins CI/CD on Kubernetes.
- AI & Backend Engineer, Qureos LLC (Dubai, remote freelance contract), May to August 2025. Built IRIS, a voice AI assistant serving live users looking for jobs, with a custom speech-to-text, LLM and text-to-speech pipeline on LiveKit, Redis caching, Twilio phone calls and a RAG layer over hiring data.
- Full Stack Engineer, Objectual Systems Ltd (Karachi, remote full-time), July 2024 to March 2025. Web and mobile products including SpotIt, a merchandising app with barcode shelf scanning on Google Play.

## Projects

- NUST Olympiad Platform (Dec 2025 to Feb 2026): registration and payments for 3,000+ participants, AI passport-photo validation, automated invoices. https://olympiad.nust.edu.pk

## Skills

Python, TypeScript, C/C++, Java, SQL; Kubernetes, Docker, Azure, AWS, Google Cloud, Jenkins, Terraform, GitHub Actions; FastAPI, Node.js, Next.js, React; PyTorch, Vertex AI, LangChain, LiveKit, Redis, PostgreSQL, MongoDB.

## Links

- Website: ${SITE_URL}
- Resume (PDF): ${SITE_URL}${RESUME_PATH}
- GitHub: ${PROFILES.github}
- LinkedIn: ${PROFILES.linkedin}
- Upwork: ${PROFILES.upwork}
- Email: ${EMAIL}
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
