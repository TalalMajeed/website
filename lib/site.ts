// One source of truth for the facts search engines and AI answer engines read.
// The apex domain redirects to www, so every canonical URL uses www.
export const SITE_URL = "https://www.talalmajeed.com";
export const SITE_NAME = "Talal Majeed";
export const SITE_ROLE = "Software Engineer";
export const SITE_TITLE = `${SITE_NAME} — ${SITE_ROLE}`;
export const SITE_DESCRIPTION =
  "Software & AI engineer working across cloud infrastructure, intelligent agents, and full-stack platforms. Currently shipping production Kubernetes for a banking platform.";
export const EMAIL = "m.talal.majeed@gmail.com";
export const RESUME_PATH = "/Talal%20Majeed%20-%20Resume.pdf";

export const PROFILES = {
  github: "https://github.com/TalalMajeed",
  linkedin: "https://www.linkedin.com/in/talalmajeed/",
  upwork: "https://www.upwork.com/freelancers/muhammadtalalm",
};

export const KNOWS_ABOUT = [
  "Software Engineering",
  "DevOps",
  "Kubernetes",
  "Azure Kubernetes Service",
  "Observability",
  "CI/CD",
  "Voice AI agents",
  "Retrieval-augmented generation",
  "Large language models",
  "Full-stack web development",
  "Next.js",
  "Python",
  "TypeScript",
];

// JSON-LD graph: the site, the profile page and the person it describes.
export function structuredData() {
  const personId = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_TITLE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": personId },
        dateModified: new Date().toISOString().slice(0, 10),
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        alternateName: "Muhammad Talal Majeed",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: `mailto:${EMAIL}`,
        jobTitle: "Software Engineer",
        description: SITE_DESCRIPTION,
        worksFor: [
          {
            "@type": "Organization",
            name: "Codedevza AI",
            url: "https://codedevza.com/",
          },
          {
            "@type": "Organization",
            name: "Data Pulse Technologies",
            address: { "@type": "PostalAddress", addressCountry: "IE" },
          },
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "National University of Sciences and Technology (NUST)",
          sameAs: "https://nust.edu.pk",
        },
        homeLocation: {
          "@type": "Place",
          name: "Islamabad, Pakistan",
        },
        knowsAbout: KNOWS_ABOUT,
        sameAs: Object.values(PROFILES),
        subjectOf: {
          "@type": "DigitalDocument",
          name: `${SITE_NAME} — Resume`,
          url: `${SITE_URL}${RESUME_PATH}`,
          encodingFormat: "application/pdf",
        },
      },
    ],
  };
}
