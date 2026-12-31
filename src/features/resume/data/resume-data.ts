import type { ResumeData } from "./types";

export const resumeData: ResumeData = {
  name: "Eduardo Kegler",
  title: "Senior Frontend Engineer",
  contact: {
    location: "Florianópolis, Santa Catarina, Brazil",
    email: "eduardokegler1@gmail.com",
    linkedin: {
      label: "linkedin.com/in/eduardokegler",
      url: "https://www.linkedin.com/in/eduardokegler/",
    },
    github: {
      label: "github.com/EduKegler",
      url: "https://github.com/EduKegler",
    },
    portfolio: {
      label: "eduardo.kegler.dev",
      url: "https://eduardo.kegler.dev/",
    },
  },
  summary:
    "Senior frontend engineer with 8 years of experience, focused on sign-up, identity and real-time trading interfaces. At Coinbase, raised sign-up conversion by 35% and cut auth flow load time by 20%. At Liquid Labs, was the sole frontend engineer on a DeFi trading app that reached a public testnet with over 1 million users.",
  jobs: [
    {
      company: "NG.cash",
      companyDetail: "Brazilian fintech",
      role: "Senior Software Engineer",
      location: "Remote",
      period: "05/2026 - Present",
      stack: ["TypeScript", "React", "Next.js", "React Native", "NestJS", "AWS SNS/SQS", "Feature Flags", "PostHog", "Datadog", "AWS Lambda", "AWS CDK", "GitLab CI"],
      bullets: [
        "Built the Next.js checkout flow for NG Pack Web, so people without an NG.cash account could buy an in-app product. Adapted the entire site for mobile, including sign-up, OTP login and identity verification.",
        "Compared five architectures for an event-driven rewards service and wrote the RFC. Then built it solo in NestJS on AWS SNS/SQS and deployed it to production in 10 days.",
        "Delivered the new home navigation in React Native end to end, nearly solo: RFC, design-system component, grid engine, skeleton loading, A/B experiment, feature flags and observability. Rolled it out to 100% of adult users.",
        "Traced 3 of the top login errors to one bug, where a password reset did not update the saved credential, and shipped the fix. Found the cause of a biometric autologin failure by reading react-native-keychain internals.",
        "Cut AWS Lambda provisioned concurrency from 151 to 22 instances after finding paid capacity no service used, with a CDK rollout that kept a fallback in place.",
      ],
    },
    {
      company: "Liquid Labs",
      companyDetail: "GTE / gte.xyz",
      role: "Senior Frontend Engineer (Contract)",
      location: "Remote",
      period: "03/2025 - 02/2026",
      stack: ["React", "TypeScript", "Next.js", "Zustand", "TanStack Query", "Storybook", "React Hook Form", "Zod", "Viem", "Privy", "Vitest", "WebSockets", "Amplitude", "Monorepo", "pnpm"],
      bullets: [
        "As the sole frontend engineer, built 5 trading products (AMM, CLOB, perpetuals, token launchpad and portfolio tracking) and took the frontend from zero to a public testnet with over 1 million users in under a year.",
        "Built and owned the internal design system, with 20+ Storybook components.",
        "Rebuilt the frontend in under 2 months when the product pivoted to real-time perpetuals. Adapters let one frontend run on two blockchains, at the cost of more mapping code to maintain.",
        "Implemented wallet connectivity and authentication with Privy and Viem: wallet login, session handling and transaction flows across the platform.",
        "Built real-time portfolio and trading UIs on WebSocket streams for balances, PnL, open positions and order execution, and improved large-dataset rendering and Core Web Vitals on the live trading screens.",
        "Made the design decisions and reviewed the production changes, using Codex and Claude Code for scaffolding, refactors and tests. Kept frontend test coverage above 90% with Vitest.",
      ],
    },
    {
      company: "Coinbase",
      role: "Software Engineer, Frontend",
      location: "Remote",
      period: "08/2021 - 03/2025",
      stack: ["React", "TypeScript", "GraphQL", "OAuth/OIDC", "Jest", "Vite", "Cypress", "React Testing Library", "Storybook", "i18n", "Feature Flags", "Datadog", "Amplitude", "Turborepo", "Monorepo"],
      bullets: [
        "Led Unified Signup 2.0, a sign-up redesign that raised conversion by 35%. A/B tested Apple and Google sign-in and sign-up flows behind feature flags.",
        "Built accessible (WCAG), responsive, cross-browser sign-in flows used by 200,000 people a day, with OAuth for Apple, Google and Ethereum wallets.",
        "Shipped the App Switcher across Coinbase Help Center, Tracer and Commerce with i18n and Amplitude analytics.",
        "Cut load time by 20% in the main authentication flows by caching server requests, deferring non-critical scripts and moving heavy work to web workers.",
        "Mentored a mid-level engineer, reviewed code and wrote RFCs across a Turborepo monorepo, and interviewed frontend engineering candidates. Updated Go back-end endpoints when a feature needed them.",
      ],
    },
    {
      company: "Tech6",
      role: "Software Engineer",
      location: "Brazil",
      period: "06/2019 - 08/2021",
      stack: ["React", "TypeScript", "GraphQL", "JavaScript", "Storybook"],
      bullets: [
        "Developed and maintained a real estate platform in React, TypeScript and GraphQL, used by 3,000 people.",
        "Designed and built an internal design system shared by 3 platforms, responsive and cross-browser.",
        "Worked directly with the client's CEO and CTO to turn their requests into sprint tasks.",
        "Implemented an automated invoice generation system for transaction participants, replacing a manual process for every transaction.",
      ],
    },
    {
      company: "Todobit",
      role: "Junior Software Engineer",
      location: "Brazil",
      period: "12/2018 - 06/2019",
    },
    {
      company: "UFSC Telemedicine Lab",
      role: "Software Engineering Intern",
      location: "Brazil",
      period: "08/2018 - 12/2018",
    },
  ],
  skills: [
    {
      label: "Frontend",
      items: ["React", "React Native", "TypeScript", "Next.js", "JavaScript", "Tailwind CSS", "Redux", "Zustand", "TanStack Query", "React Hook Form", "Zod", "Storybook", "Vite", "Webpack", "HTML", "CSS"],
    },
    {
      label: "API/Backend",
      items: ["Node.js", "NestJS", "GraphQL", "REST APIs", "WebSockets", "PostgreSQL"],
    },
    {
      label: "Auth/Identity",
      items: ["OAuth", "OIDC", "Wallet Connectivity"],
    },
    {
      label: "Architecture",
      items: ["Design Systems", "Accessibility (WCAG)", "SSR/SSG", "SEO", "Caching Strategies", "Internationalization (i18n)", "Feature Flags", "RFC Authoring"],
    },
    {
      label: "Quality & Observability",
      items: ["Jest", "Vitest", "Cypress", "React Testing Library", "Core Web Vitals", "Datadog", "Amplitude", "PostHog"],
    },
    {
      label: "Delivery",
      items: ["Code Reviews", "Mentoring", "CI/CD", "GitHub Actions", "GitLab CI", "Vercel", "Monorepo", "Turborepo", "pnpm"],
    },
    {
      label: "AI Tools",
      items: ["Claude Code", "Codex", "Prompt Engineering", "MCP"],
    },
    {
      label: "Web3/Trading",
      items: ["Viem", "Privy", "Wagmi", "DeFi", "AMM", "CLOB", "Perpetuals", "Real-time Data UIs"],
    },
  ],
  education: [
    {
      school: "Universidade do Vale do Itajaí",
      degree: "Bachelor's Degree in Computer Science",
      period: "2017 - 2021",
      location: "Brazil",
    },
  ],
  languages: "Portuguese (Native), English (Fluent, full professional proficiency)",
};
