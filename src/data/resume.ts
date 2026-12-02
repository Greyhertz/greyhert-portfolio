// data/resume.ts

export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export const RESUME_DATA = {
  name: "Prince Nonye",
  initials: "PN",
  avatar: "/avatar.jpg", // Place your photo in public/avatar.jpg
  title: "Full-Stack Software Engineer",
  location: "Nigeria",
  availability: "Open to opportunities",
  summary:
    "Software engineer focused on building fast, accessible web applications and clean user interfaces with TypeScript, React, and Next.js. Passionate about turning complex workflows into simple, reliable products.",
  contact: {
    email: "greyhert120@gmail.com",
    github: "https://github.com/Greyhertz",
    linkedin: "https://www.linkedin.com/in/prince-nonye-289988371",
    x: "https://x.com/PrinceO19277352",
    youtube: "", // Add URL if you have a channel, or leave empty to hide
    website: "", // Optional personal domain
  },
  skills: {
    Frontend: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui"],
    Backend: ["Node.js", "PostgreSQL", "Drizzle / Prisma", "REST APIs"],
    "Tools & Cloud": ["Git", "pnpm", "Docker", "Vercel", "CI/CD"],
  },
  experience: [
    {
      role: "Frontend / Full-Stack Developer",
      company: "Company Name",
      location: "Remote",
      period: "2024 — Present",
      highlights: ["TODO: "],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: "Stellar Tools",
      description:
        "Financial infrastructure for the Stellar economy—supporting native asset payments, metered Soroban smart-contract subscriptions, hosted checkouts, and webhooks. (Draft: tell me your exact contributions!)",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Stellar"],
      liveUrl: "https://stellartools.dev",
      repoUrl: "https://github.com/payrouteshq/stellartools",
      featured: true,
    },
    {
      title: "Ampliflow",
      description:
        "TODO: Ampliflow reduces friction in creative processes by integrating the essential functions into a single, cohesive workspace, reducing tool fatigue and helping creators focus on quality.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      liveUrl: "",
      repoUrl: "",
      featured: true,
    },

    {
      title: "Shelfmark",
      description: "TODO: Replace with your project description.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "shelfmark-seven.vercel.app",
      repoUrl: "",
      featured: true,
    },
  ] satisfies Project[],
  education: [
    {
      degree: "Your Degree / Certification",
      institution: "Your Institution",
      period: "20XX — 20XX",
      details: "TODO: Replace with your education details.",
    },
  ] satisfies Education[],
};
