export const site = {
  name: "sandeep mehta",
  title: "sandeep mehta — product management",
  description:
    "Economics student and product developer in New Delhi, turning ideas into real products.",
  url: "https://sandeepmehta.vercel.app",
};

export const hero = {
  photo: "/profile.jpg",
  tagline: "Interested in product development and building things people actually use.",
  intro:
    "I'm Sandeep, an economics student and product developer. I take ideas and turn them into real products, from understanding the problem to designing, building and launching the solution.",
};

export type Entry = {
  title: string;
  org: string;
  url?: string;
  date: string;
  logo?: string;
  bullets: string[];
};

export const experience: Entry[] = [
  {
    title: "Founder's Office Intern",
    org: "YLAC",
    url: "https://theylacproject.com/",
    date: "June 2026 – Present",
    logo: "/logos/ylac.png",
    bullets: [
      "Built and launched the Youth in the Loop Summit website for schedule, speakers and sign-ups, with **2,500+ registrations**.",
      "Analyzed travel data from 34 commuters in **One Less Car**, an experiment with Uber. 22 faced first/last-mile gaps, and 20 were still vehicle-free a week later.",
      "Noticed that YLAC only posted static content. Introduced reels and new formats, and **impressions grew by 31%**.",
      "Ran Meta ads alongside organic posts for the fellowship, contributing to **28% more responses** from across India.",
      "Tracked 35+ posts and **146K+ engagements** to decide what to publish next.",
    ],
  },
  {
    title: "Public Policy Fellow",
    org: "YLAC",
    url: "https://theylacproject.com/",
    date: "April 2026 – May 2026",
    logo: "/logos/ylac.png",
    bullets: [
      "Compared farming models across Indian states in a team of 5, using data on farmer income and crop diversification.",
      "Turned the findings into policy recommendations **submitted to a Member of Parliament**.",
    ],
  },
];

export const leadership: Entry[] = [
  {
    title: "President",
    org: "Zephyr, Filmmaking and Photography Society",
    date: "",
    bullets: ["Lead **150+ members**. Ran 3 events with **3,500+ attendees** and onboarded 8 sponsors."],
  },
  {
    title: "Strategic Communications",
    org: "Global Shapers Community, New Delhi Hub (World Economic Forum)",
    date: "",
    bullets: ["Managed the hub's social media, and wrote and designed content for its Climate Emergency project."],
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Product & strategy",
    items: ["Product strategy", "Roadmapping", "User research", "Usability testing", "PRDs", "User stories", "MVP scoping", "GTM planning", "Success metrics", "Market research"],
  },
  {
    category: "Data & analytics",
    items: ["SQL", "Google Analytics", "Funnel analysis", "Cohort analysis", "A/B testing", "KPI dashboards"],
  },
  {
    category: "AI",
    items: ["LLM applications", "RAG", "Prompt engineering", "Claude Code"],
  },
  {
    category: "Tools",
    items: ["Figma", "Jira", "Notion", "Power BI", "Excel", "BigQuery", "Google Cloud", "Vercel", "Meta Ads", "Git", "GitHub"],
  },
  {
    category: "Tech",
    items: ["Python", "Pandas", "TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase", "Tailwind CSS"],
  },
];

export const education: Entry[] = [
  {
    title: "B.A. (Hons.) Business Economics",
    org: "College of Vocational Studies, Delhi University",
    date: "2024 – 2027 (expected)",
    logo: "/logos/du.png",
    bullets: ["**GPA:** 7.91/10"],
  },
];

export const excites =
  "Building products around real use cases, where I know who needs it and why. I enjoy product design, from how something looks to how simple it feels to use. I also love storytelling: explaining an idea so clearly that people want to try it.";

export const links = [
  { label: "email", href: "mailto:sandeepmehta2508.connect@gmail.com" },
  { label: "linkedin", href: "https://www.linkedin.com/in/sandeep-mehta-25bb99231/" },
  { label: "github", href: "https://github.com/sandeepmehta08" },
];

export type Project = {
  title: string;
  logo: string;
  summary: string;
  url: string;
  prd: string;
  repo: string;
  points: { label: string; text: string }[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Tuple",
    logo: "/projects/tuple.svg",
    summary: "Ask your data a question in plain English, and see the proof behind the answer.",
    url: "https://asktuple.vercel.app",
    prd: "https://app.notion.com/p/Tuple-Product-Requirements-Document-443f1d75afc9813a8137c066bfc20a60",
    repo: "https://github.com/sandeepmehta08/tuple",
    points: [
      { label: "Problem", text: "People who don't know SQL wait on an analyst for simple answers. General AI chat tools are quicker, but they can make up numbers." },
      { label: "Decision", text: "Show the exact query behind every database answer, and only ever **read** the data. Dashboards and team workspaces stayed out of this version." },
      { label: "Pricing", text: "50 free questions, then bring your own AI key from any of 5 providers, **with no markup**." },
      { label: "Result", text: "I tested it with 30+ non-technical users, and **85% got a correct answer on their own**." },
    ],
    tags: ["Usability testing", "MVP scoping", "Pricing", "Next.js", "PostgreSQL", "Gemini"],
  },
  {
    title: "Vok.AI",
    logo: "/projects/vok.png",
    summary: "An AI assistant that phones your leads and tells you who to call back first.",
    url: "https://vok-ai-tawny.vercel.app",
    prd: "https://app.notion.com/p/Vok-AI-Product-Requirements-Document-443f1d75afc9814a8447de3103d8a016",
    repo: "https://github.com/sandeepmehta08/Vok.ai",
    points: [
      { label: "Problem", text: "Sales teams get more enquiries than they can call, so good leads wait in the same queue as poor ones." },
      { label: "Decision", text: "**Three verdicts, not two.** An unsure lead needs a follow-up, not a rejection, even if someone still has to review each maybe." },
      { label: "Trust", text: "Every verdict comes with a reason and the full transcript, so a person can check it before acting." },
      { label: "Result", text: "A live demo anyone can try without signing up, and a dashboard with **3 funnel metrics**, from first call to qualified lead." },
    ],
    tags: ["Roadmap", "User flows", "Funnel metrics", "React", "Node.js", "Twilio"],
  },
  {
    title: "Klera",
    logo: "/projects/klera.png",
    summary: "A retro arcade in the browser: six games, one login, one coin wallet.",
    url: "https://klera-gaming.vercel.app",
    prd: "https://app.notion.com/p/Klera-Product-Requirements-Document-443f1d75afc981d0ba6ceb4a7374d1c3",
    repo: "https://github.com/sandeepmehta08/Klera-Gaming",
    points: [
      { label: "Goal", text: "Get players to try more than one game." },
      { label: "Decision", text: "Share **one login and one coin balance** across all six games. Coins run in test mode, so no real money moves." },
      { label: "Launch", text: "Took the MVP to a go-to-market stall on campus." },
      { label: "Result", text: "**350+ players**, and 60% of them tried two or more games." },
    ],
    tags: ["Go-to-market", "MVP launch", "Engagement", "React", "Firebase"],
  },
];
