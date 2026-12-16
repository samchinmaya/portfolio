import { Icons } from "@/components/icons";
import { FileText, GitPullRequest, HomeIcon } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiBun,
  SiCloudinary,
  SiDrizzle,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

type Skill = {
  name: string;
  icon: IconType;
  // brand colour; monochrome logos follow the text colour so they work in light and dark mode
  color?: string;
};

const skills: Skill[] = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express", icon: SiExpress },
  { name: "Bun", icon: SiBun },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Drizzle ORM", icon: SiDrizzle },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Mongoose", icon: SiMongoose },
  { name: "REST APIs", icon: SiOpenapiinitiative, color: "#6BA539" },
  { name: "JWT Auth", icon: SiJsonwebtokens },
  { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub },
];

export const DATA = {
  name: "Chinmaya Samantara",
  initials: "CS",
  url: "https://samchinmaya.vercel.app",
  location: "",
  locationLink: "",
  description:
    "Backend developer building toward quantitative development through C++, probability, and systems engineering. Currently building an n8n clone in TypeScript.",
  summary:
    "I build backend systems and I am working toward quantitative development through C++, probability, algorithms, and careful systems engineering. I learn by rebuilding real products from scratch, which has taught me authentication, data modelling, file uploads, and API design. Right now I am building an [n8n clone](https://github.com/samchinmaya/n8n) with Bun, Elysia, PostgreSQL, and Drizzle ORM, and I recently shipped [комп](https://samchinmaya.github.io/komp), a Rust CLI and MCP server that shrinks logs before Claude reads them. I also contribute to open source: I have had {{mergedPRs}} pull requests merged into [Mifos X](https://github.com/openMF/web-app), its new [React app](https://github.com/openMF/mifos-x-web-app-react), its [AI self-service server](https://github.com/openMF/mcp-mifosx-self-service) and [self-service plugin](https://github.com/openMF/selfservice-plugin), [Apache Fineract](https://github.com/apache/fineract), the open-source core banking stack, and [Paradev](https://github.com/ParadevAI/Paradev), a desktop app for running coding agents in parallel. I am looking for opportunities to learn from and contribute to a team.",
  // Dated work shown on the year dial. Merged pull request counts are added per month.
  yearEvents: {
    "2026-02": [
      { title: "Started at 100xDevs", detail: "Backend engineer: REST APIs, MongoDB schemas, JWT auth and file uploads." },
    ],
    "2026-09": [
      { title: "Started reviewing pull requests", detail: "Code reviews on Apache Fineract and the p5.js Web Editor.", href: "#code-reviews" },
    ],
    "2026-11": [
      { title: "Mifos deployed my contributions", detail: "My self-service work went onto the online banking demo." },
    ],
  } as Record<string, { title: string; detail: string; href?: string }[]>,
  avatarUrl: "/me.webp",
  resumeUrl: "/Chinmaya_Samantara_Resume.pdf",
  skills,
  // Reviews and review comments on other contributors' pull requests.
  codeReviews: [
    {
      pullRequest: "Apache Fineract #7374",
      href: "https://github.com/apache/fineract/pull/7374#issuecomment-7693277132",
      status: "Open",
      summary: "Showed that a new permission check could never fail, because the shared authorization rules already block the endpoint. A maintainer agreed and pointed the PR at the ticket's real scope.",
    },
    {
      pullRequest: "Mifos web-app #4407",
      href: "https://github.com/openMF/web-app/pull/4407#issuecomment-7443883335",
      status: "Open",
      summary: "Found a whitespace case the pipe and its component handled differently. The author fixed it, and I confirmed the new test fails on the old code.",
    },
    {
      pullRequest: "Apache Fineract #6936",
      href: "https://github.com/apache/fineract/pull/6936#issuecomment-6902298534",
      status: "Merged",
      summary: "Suggested the shared ObjectMapper. The author adopted it, and a maintainer credited the comment.",
    },
    {
      pullRequest: "Apache Fineract #6478",
      href: "https://github.com/apache/fineract/pull/6478#pullrequestreview-5562422574",
      status: "Merged",
      summary: "Restored the old query to prove the new PostgreSQL regression test catches the bug.",
    },
    {
      pullRequest: "Apache Fineract #6500",
      href: "https://github.com/apache/fineract/pull/6500#pullrequestreview-5562187053",
      status: "Merged",
      summary: "Compared develop and the pull request on PostgreSQL to verify a savings balance fix.",
    },
    {
      pullRequest: "p5.js Web Editor #4305",
      href: "https://github.com/processing/p5.js-web-editor/pull/4305#pullrequestreview-5333412612",
      status: "Open",
      summary: "Traced a dropdown bug to a reducer crash and suggested the regression test later added.",
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/open-source", icon: GitPullRequest, label: "Open Source" },
    { href: "/Chinmaya_Samantara_Resume.pdf", icon: FileText, label: "Resume" },
  ],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/samchinmaya",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/chinmaya-samantara-313b56303/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/samchinmayf2",
        icon: Icons.x,
        navbar: true,
      },
    },
  },
  // Organizations on the open-source page, in display order. Keys are GitHub owners.
  orgs: [
    {
      key: "openMF",
      name: "Mifos Initiative",
      href: "https://mifos.org",
      summary: "Open-source core banking for microfinance and financial inclusion.",
    },
    {
      key: "apache",
      name: "Apache Software Foundation",
      href: "https://www.apache.org",
      summary: "Home of Apache Fineract, the core banking engine behind Mifos X.",
    },
    {
      key: "processing",
      name: "Processing Foundation",
      href: "https://processingfoundation.org",
      summary: "Creative coding tools, including p5.js and its web editor.",
    },
    {
      key: "ParadevAI",
      name: "Paradev",
      href: "https://paradev.com",
      summary: "Open-source workspace for running Claude Code, Codex and other coding agents in parallel.",
    },
    {
      key: "zulip",
      name: "Zulip",
      href: "https://zulip.com",
      summary: "Open-source team chat organized into topics.",
    },
  ],
  openSource: [
    {
      title: "Mifos X Web App",
      repo: "openMF/web-app",
      org: "openMF",
      href: "https://github.com/openMF/web-app/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "Angular front end of Mifos X, an open-source core banking platform for microfinance. Fixed repayments not being recorded from the collection sheet, fixed deposits activating without debiting the linked savings account, group loan (GLIM) and group savings (GSIM) applications creating broken or duplicate accounts, loan product edits that silently changed how installments are rounded, standing instructions that could not be deleted, savings charges that could not be paid, loan charge-offs and recurring deposit premature closures that always failed, forms starting on the computer date instead of the business date, Buy Now Pay Later and credit card EMI loan products that the guided wizard could not create, a share account Delete action that always failed, charges deleted when editing a savings application, duplicate loans and savings accounts on double-click, and dates breaking in Safari. Also found buttons and menu entries that only administrators could see because the app checked permission codes Fineract doesn't have, and switched the navigation page, loan transaction actions, savings Block/Unblock, recurring deposit charges, the Reschedule Loan checker queue, undo transfer and teller cashier actions to Fineract's real codes.",
      technologies: ["Angular", "TypeScript", "RxJS"],
    },
    {
      title: "Mifos X Web App (React)",
      repo: "openMF/mifos-x-web-app-react",
      org: "openMF",
      href: "https://github.com/openMF/mifos-x-web-app-react/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "The new React rewrite of the Mifos X web app. Wired up the loan and savings account actions so they actually submit to Fineract: approving, disbursing and undoing loans, repayments, prepay and foreclosure, write-offs, charge-offs and interest waivers, and savings deposits, withdrawals, approval and activation. Also added editing savings products.",
      technologies: ["React", "TypeScript", "Redux Toolkit"],
    },
    {
      title: "Mifos X Self-Service MCP Server",
      repo: "openMF/mcp-mifosx-self-service",
      org: "openMF",
      href: "https://github.com/openMF/mcp-mifosx-self-service/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "Model Context Protocol server that lets an AI assistant act for a Mifos X self-service customer. Kept the login inside the server instead of passing passwords through tools, made transfers a two-step prepare-and-confirm, checked loan and savings applications against the bank's template with a confirmation step before submitting, added beneficiaries and loan guarantors with typed fields, returned readable bank errors instead of raw responses, made document capture refuse every file path when no capture folder is configured, and added tools for transfer fees and quotes, loan simulation, share accounts, security activity, branch locations and product details.",
      technologies: ["Python", "MCP", "Pytest"],
    },
    {
      title: "Mifos X Self-Service Plugin",
      repo: "openMF/selfservice-plugin",
      org: "openMF",
      href: "https://github.com/openMF/selfservice-plugin/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "Fineract plugin behind the Mifos X mobile and online banking apps. Added self-service endpoints for loan guarantors, stopped a customer from moving a savings application to another client or a group, kept a beneficiary's transfer limit when it is renamed, checked the beneficiary and daily transfer limits again when a transfer is confirmed and approved, fixed external beneficiaries that lost their IBAN or phone number or were saved where the customer could never see them, fixed mobile registration failing when a customer gave a middle name, applied the loan product's limits to the public loan simulation, and made withdrawing a savings application actually withdraw it before telling the customer it was done. The maintainers have deployed my contributions behind the live [Mifos online banking](https://online-banking.mifos.community) app.",
      technologies: ["Java", "Spring Boot", "Fineract"],
    },
    {
      title: "Apache Fineract",
      repo: "apache/fineract",
      org: "apache",
      href: "https://github.com/apache/fineract/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "Java back end behind Mifos X, an Apache Software Foundation project. Fixed collection sheet repayments that were silently not saved, withdrawal fees and interest accruals not reversing when a savings transaction is undone, share product updates that dropped the issued shares or could not add charges, recurring deposit updates that lost the deposit frequency, recovery totals lagging a payment behind, attendance for center meetings, webhook creation, client collateral listing, client API responses, a loan product external ID change that wiped the product's accounting mappings, overdraft limits checked against today instead of the withdrawal's own date, undoing a savings transaction that was already reversed, early-termination interest rounded at the daily rate, provisioning criteria updates that erased what they left out, and progressive loan foreclosure, which now accelerates the loan's maturity. Also converted the group, center, collateral and fund APIs to return typed objects. Moved provisioning queries to type-safe QueryDSL, with tests against real PostgreSQL and MySQL databases, and built a test harness for savings interest whose findings became the accrual bug reports FINERACT-3417, FINERACT-3555 and FINERACT-3602. Seven of these fixes ship in the Apache Fineract 1.16.0 release.",
      technologies: ["Java", "Spring Boot", "PostgreSQL"],
    },
    {
      title: "Paradev",
      repo: "ParadevAI/Paradev",
      org: "ParadevAI",
      href: "https://github.com/ParadevAI/Paradev/pulls?q=is%3Apr+author%3Asamchinmaya+is%3Amerged",
      summary:
        "Electron desktop app for running Claude Code, Codex and other coding agents side by side. Made page links respect the \"Open in new tab\" setting, showed each chat's generated title instead of the agent's name, and stopped long words in agent question cards from overflowing the card.",
      technologies: ["TypeScript", "React", "Electron", "Bun"],
    },
  ],
  projects: [
    {
      title: "Project Research Report",
      href: "https://github.com/samchinmaya/project-research-report",
      dates: "Dec 2026",
      month: "2026-12",
      active: true,
      description:
        "An open-source Claude Code skill that writes a paper-style research report about any software project from its real code, tests and git history, and saves the PDF in the project's own docs/ folder. It packages the workflow I used for the research report on my n8n clone.\n\n" +
        "- **Research:** reads the README, manifests, schema, entry point and core logic, and runs the project's own type check and tests so every number in the report comes from a real run\n" +
        "- **Report:** abstract, system design, implementation with captioned code listings, verification results, limitations and references, in an A4 paper layout\n" +
        "- **Safety:** shows only variable names from `.env` files, never values, and keeps the PDF out of git through `.git/info/exclude` unless asked to commit it\n" +
        "- **Rendering:** a shell script prints the HTML to PDF with headless Chrome, Chromium, Edge or Brave on macOS, Linux and Windows\n" +
        "- **Distribution:** packaged as a Claude Code plugin with a marketplace manifest, so anyone installs it with two `/plugin` commands",
      technologies: ["Claude Code", "Agent Skills", "Bash", "HTML", "CSS", "Headless Chrome"],
      links: [
        {
          type: "Source",
          href: "https://github.com/samchinmaya/project-research-report",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "комп (komp)",
      href: "https://samchinmaya.github.io/komp",
      dates: "Nov 2026",
      month: "2026-11",
      active: true,
      description:
        "A Rust CLI and MCP server that compresses logs on your machine before Claude reads them. A 2,001-line log drops from ~75,958 tokens to ~344, and the raw logs never enter the conversation.\n\n" +
        "- **Compressor:** a five-step pipeline that parses plain text, JSON, logfmt, klog and syslog lines, mines templates with a Drain-style parse tree, turns differing tokens into slots, and merges repeats into one line with counts, time ranges and value ranges\n" +
        "- **Keeps what matters:** errors keep their values and stack traces (framework frames folded), exceptions join the error line they belong to, and values bunched in time, like 503s during an outage, get their own line\n" +
        "- **Real-world logs (merged after v0.2.0):** unwraps Docker, containerd, `kubectl --prefix` and Docker Compose output, parses nginx and Apache access logs with severity from the HTTP status, caps very long lines and total summary size while keeping errors first, and refuses gzip and binary input\n" +
        "- **MCP server:** JSON-RPC 2.0 over stdio written by hand, with tools that read logs from the clipboard, a file or `kubectl logs`\n" +
        "- **Privacy check:** before compressing, komp refuses text that isn't logs, such as `.env` files and SSH keys, and redacts secrets and personal data on the user's machine\n" +
        "- **Results:** over 99% fewer tokens on each of the four test logs (Go, Spring Boot, Node.js, kubelet)\n" +
        "- **Benchmarks:** on an Apple M5 Mac with 16 GB of memory, the 2 MB v0.2.0 binary handles a 2,001-line log in 27 ms with 15.8 MB peak memory, and the same log repeated to 100,050 lines in 632 ms with 131.5 MB (0.80% of system memory)\n" +
        "- **Compared with shell tools:** across the four test logs, komp kept all 14 facts from its test suite in ~1,177 tokens, while `tail -n 100` kept 10 in ~17,259 and `grep` for errors and warnings kept 9 in ~35,083\n" +
        "- **Real run:** tested v0.1.0 in a Claude Code session on macOS with komp's networking blocked by the system sandbox; Claude found the cause of the outage from the 11-line summary\n" +
        "- **Website:** a Next.js site where scrolling plays the recorded Claude Code run, zooming between the terminal and the result, scroll-driven sections that walk through the five compression steps and the features komp keeps, and interactive benchmark charts\n" +
        "- **Shipping:** 59 tests, CI on Linux, macOS and Windows with format and strict lint checks, release binaries for 5 platforms and a checksum-verified one-line installer",
      technologies: ["Rust", "MCP", "JSON-RPC", "Regex", "Kubernetes", "GitHub Actions", "Next.js"],
      links: [
        {
          type: "Website",
          href: "https://samchinmaya.github.io/komp",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/samchinmaya/komp",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Download",
          href: "https://github.com/samchinmaya/komp/releases/latest",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Rev AI",
      href: "https://github.com/samchinmaya/rev-ai",
      dates: "Nov 2026",
      month: "2026-11",
      active: true,
      description:
        "A macOS app that lives as a Dynamic Island around the notch and in the menu bar, and runs git and GitHub tasks from plain-English prompts. Ask it to \"commit my changes with a good message and push\" or \"rebase on main\", and each command it runs shows up as a card with its output.\n\n" +
        "- **Assistant:** an AI agent with exactly two tools, `git` and `gh`. Each call runs one command with `execFile` (no shell) in the selected repo\n" +
        "- **Approval for risky commands:** force pushes, hard resets, rebases, merges and deletes pause for Approve / Deny; pushes to main, amends and PR comments ask first too; interactive flags and changes to `gh auth`, secrets and keys are never allowed\n" +
        "- **Pull requests:** open PRs in the current repo with review state, checks and conflicts, your PRs across GitHub, and PRs waiting for your review. Check out, send to the assistant or merge, and the Merge button only appears where you have write access\n" +
        "- **Inbox:** GitHub notifications with an unread count in the menu bar; the island peeks out with the newest one, shows a spinner while the assistant works and turns orange when a command needs approval\n" +
        "- **Providers:** uses your Claude plan through the Claude Code CLI with Rev's `git`/`gh` tools served over a local MCP server, or an OpenRouter, Groq or Anthropic API key stored encrypted in the macOS keychain\n" +
        "- **Design:** a compact Apple-style window that morphs open from the island with ⌘⇧Space, can be resized by dragging and remembers its size\n" +
        "- **Widget:** a native SwiftUI WidgetKit widget for the desktop and Notification Center showing PRs to review, your open PRs and unread notifications\n" +
        "- **Shipping:** 13 tests covering the risk rules, providers, PRs and inbox, and a .dmg build with electron-builder",
      technologies: ["Electron", "JavaScript", "Node.js", "Claude API", "MCP", "GitHub CLI", "Swift", "WidgetKit"],
      links: [
        {
          type: "Source",
          href: "https://github.com/samchinmaya/rev-ai",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Widget",
          href: "https://github.com/samchinmaya/rev-ai-widget",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "n8n Clone",
      href: "https://github.com/samchinmaya/n8n",
      dates: "Oct 2026 · v0.1.0",
      month: "2026-10",
      active: true,
      description:
        "A workflow automation tool inspired by n8n, built from scratch in TypeScript. Users chain nodes like HTTP Request and Set into a workflow and run it by hand, from a webhook or on a cron schedule. The backend API is released as v0.1.0; the visual editor is next.\n\n" +
        "- **Engine:** PostgreSQL schema with Drizzle ORM (users, workflows, credentials, executions), ArkType types, and a runner that finds the trigger, follows the edges and passes each node's output to the next (Manual Trigger, Schedule Trigger, HTTP Request and Set nodes). It stops a run if the workflow loops back on itself\n" +
        "- **API:** Elysia REST API with Swagger docs to create, list, get, update and run workflows. Every run is saved as an execution: running, then completed with its output or failed with the error. Runs cut off by a server restart are marked as failed on startup\n" +
        "- **Triggers:** a POST to an active workflow's webhook URL runs it with the request body passed through the trigger to the next node, and cron schedules run workflows automatically\n" +
        "- **Auth:** better-auth email/password sign-up, login and cookie sessions, with an Elysia plugin that protects routes; every workflow and execution route only returns the logged-in user's own data\n" +
        "- **Hardening:** a global error handler gives every error the same JSON shape and hides internal errors, and workflows are checked on create and on edit (known node types, exactly one trigger, valid cron, valid edges)\n" +
        "- **Monorepo and tests:** Turborepo with Bun workspaces, the API in `apps/server` and shared workflow types in `packages/types`; unit tests for the engine and validator run after the type check with `turbo run test`\n" +
        "- **Next:** React Flow editor, If node and branching, encrypted credentials, deploy with Docker on AWS EC2, Caddy and GitHub Actions",
      technologies: [
        "TypeScript",
        "Bun",
        "Elysia",
        "PostgreSQL",
        "Drizzle ORM",
        "ArkType",
        "better-auth",
        "Swagger",
        "Turborepo",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/samchinmaya/n8n",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Release",
          href: "https://github.com/samchinmaya/n8n/releases/tag/v0.1.0",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
