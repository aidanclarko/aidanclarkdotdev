// Everything on the site lives here. Edit this file to update the page.

export const profile = {
  name: "Aidan Clark",
  tagline: "software engineer. automator. wisconsin.",
  email: "clarkaidan622@gmail.com",
  github: "https://github.com/aidanclarko",
  githubUser: "aidanclarko",
  resume: "/Aidan_Clark_Resume.png",
};

export const about = [
  "I build software for a living, mostly automation: browser bots, data pipelines and the jobs that keep them running.",
  "Lately I've been reworking how I build with AI in the loop: what to hand off, what to check myself, and how to keep the bar where it is when code gets cheap to write.",
  "I'm also training small language models that run locally: fine-tuning them, measuring them and wiring them into games.",
  "When I'm not at a keyboard I'm probably backpacking.",
];

export type Job = {
  role: string;
  company: string;
  dates: string;
  notes: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Reliance Data",
    dates: "Dec 2025 – present",
    notes: [
      "Build ClearVet, which verifies veterinary licenses nationwide.",
      "Wrote and run the Playwright automations that pull complete license rosters from 50+ state boards and the DEA: vet, premises and controlled-substance licenses.",
      "Consolidate them into one Postgres dataset (300k+ licenses), validated before every publish, on scheduled Cloud Run jobs.",
      "Built cross-state person search that links one vet's licenses across states, with measured match accuracy.",
    ],
  },
  {
    role: "Full Stack Software Engineer Intern",
    company: "Reliance EDI Solutions",
    dates: "May 2025 – Aug 2025",
    notes: [
      "Full stack features in React, TypeScript, tRPC and MariaDB.",
      "Built a PII scrambling tool in Python + SQL across 80M+ rows; cut runtime from 100+ hours to 90 minutes.",
      "Automated DevOps tasks with Python and Bash; dug through AWS logs to improve monitoring.",
    ],
  },
  {
    role: "Audio Video Technician",
    company: "Audio Architects",
    dates: "Jun 2024 – Aug 2024",
    notes: ["Wired, tested and installed AV systems for schools and churches."],
  },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "University of Minnesota Duluth",
  dates: "2026",
  notes: "Dean's List 2022–2025",
};

export type Project = {
  name: string;
  description: string;
  stack: string;
  href?: string;
  wip?: boolean;
};

export const projects: Project[] = [
  {
    name: "npc-tk",
    description:
      "Small (0.8B and 2B) models that hold long, in-character NPC conversations, running locally on the player's machine. LoRA fine-tuning in stages, distillation from bigger models, shipped as small quantized GGUFs for llama.cpp. Soon a library game devs can drop into their own games.",
    stack: "python · lora · llama.cpp",
    wip: true,
  },
  {
    name: "cs4212graphics",
    description:
      "Computer graphics semester project: a rasterizer and a ray tracer, plus an OpenGL scene with GLSL shaders, particles and a WASD fly camera.",
    stack: "c++ · opengl · glsl",
    href: "https://github.com/aidanclarko/cs4212graphics",
  },
  {
    name: "data obfuscation tool",
    description:
      "Parallel PII scrambler for a dev database at Reliance EDI. 80M+ rows, from 100+ hours down to 90 minutes.",
    stack: "python · sql",
  },
  {
    name: "get fit",
    description: "Team-built Android fitness app with Firebase auth. Built with Scrum over three months.",
    stack: "dart · flutter · firebase",
    href: "https://github.com/aidanclarko/school_fitness_app",
  },
];

// Repos never shown in the "recently pushed" list.
export const hiddenRepos = ["outreach-mcp", "aidanclarkdotdev", "cs4212graphics", "school_fitness_app"];
