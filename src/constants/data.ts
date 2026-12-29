import { blog, company, project, review } from "@/types";
import { FaDocker, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiDjango,
  SiFastapi,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
  SiWebrtc,
} from "react-icons/si";
import { BiGitBranch, BiLogoDjango, BiLogoMongodb } from "react-icons/bi";
import { IoLogoFirebase } from "react-icons/io5";
import { SiJest } from "react-icons/si";
import Tanstack from "@/components/icons/tanstack";
import { FaAws } from "react-icons/fa6";
import { VscGitMerge } from "react-icons/vsc";
import { TbBrandReactNative, TbWebhook } from "react-icons/tb";
import { GiBearFace } from "react-icons/gi";
import { DiReact } from "react-icons/di";

const projects: project[] = [
  {
    id: 10,
    title: "Eniloop | AI Coding Workflows",
    description: "Turn a GitHub issue into a reviewable code change with coding agents, workflows, and live execution history.",
    techstack: ["Next.js", "TypeScript", "PostgreSQL", "E2B"],
    image: "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Eniloop/workspace.webp",
    altImage: "Eniloop workspace showing the coding task composer",
    gitlink: "https://github.com/kush34/Eniloop",
    liveLink: "https://eniloop.vercel.app/",
    npmPackage: "eniloop",
    award: { label: "5th", href: "/Eniloop/infer-a-thon-mentoring-certificate.pdf" },
    detailsLink: "/projects/eniloop",
  },
  {
    id: 9,
    description:
      "Open Logistics is an open-source logistics integration library that provides a unified interface for shipping providers such as Shiprocket, Delhivery, and iThink Logistics.",
    title: "Open-logistics | Integrate any logistics provider",
    techstack: ["Typescript"],
    gitlink: "https://github.com/kush34/Open-logistics",
    liveLink: "https://open-logistics.vercel.app/",
    npmPackage: "open-logistics",
    altImage: "project9-Open Logistics Library",
    detailsLink: "/projects/open-logistics",
    image: `${process.env.NEXT_PUBLIC_IMAGE9}`,
  },
  {
    id: 1,
    title: "Suchale | Real Time Messaging App",
    techstack: ["React", "Nodejs", "TailwindCSS", "Socket.IO"],
    description:
      "Suchale is a real-time messaging app similar to WhatsApp, allowing users to chat instantly, share media, and stay connected through secure, low-latency communication. It supports one-on-one and group conversations with real-time updates powered by Socket.IO.",
    gitlink: "https://github.com/kush34/Suchale",
    detailsLink: "/projects/suchale",
    image: `${process.env.NEXT_PUBLIC_IMAGE1}`,
    liveLink: "https://suchale.vercel.app/",
    altImage: "project1-Chat Application Image",
  },
  {
    id: 2,
    title: "Dr.Writer | Online Document Editor",
    techstack: ["React", "Nodejs", "TailwindCSS", "Firebase", "Socket.IO"],
    description:
      "Dr.Writer is an online document editor that allows users to create, edit, and collaborate on documents in real-time. It provides a smooth and responsive editing experience. Users can access their documents from anywhere, making it a great tool for remote work and team collaboration.",
    detailsLink: "/projects/dr-writer",
    image: `${process.env.NEXT_PUBLIC_IMAGE2}`,
    gitlink: "https://github.com/kush34/Dr.Writer",
    liveLink: "https://dr-writer.vercel.app/",
    altImage: "project2-Document Editor web app",
  },
  {
    id: 7,
    title: "Guarded AI Agent | MCP-Powered Policy Engine",
    techstack: [
      "React",
      "Node.js",
      "TailwindCSS",
      "MCP Protocol",
      "Claude API",
      "WebSockets",
    ],
    description:
      "A full-stack AI agent with real-time guardrails enforcement. Features a live policy dashboard to block tools, require human approval, and validate inputs — all without restarting the agent. Built with MCP protocol support for dynamic tool discovery across multiple servers, including a custom MCP server with CRUD tools.",
    detailsLink: "/projects/guarded-ai-agent",
    image: `${process.env.NEXT_PUBLIC_IMAGE7}`,
    altImage: "Guarded AI Agent with MCP Support and Policy Dashboard",
  },
  {
    id: 8,
    title: "Woop | VS Code Project Launcher",
    techstack: ["TypeScript", "VS Code API", "JavaScript"],
    description:
      "Woop is a VS Code extension that lets you launch, switch, and run projects directly from the status bar. Features auto-detection of dev commands across Node, Python, Go, Rust, Docker and more, with live state indicators and one-click stop/restart.",
    detailsLink: "/projects/woop",
    image: `${process.env.NEXT_PUBLIC_IMAGE8}`,
    gitlink: "https://github.com/kush34/Woop",
    liveLink:
      "https://marketplace.visualstudio.com/items?itemName=chattkush.woop",
    vsCodeExtension: "chattkush.woop",
    altImage: "Woop VS Code Project Launcher Extension",
  },
  {
    id: 3,
    title: "Meet | Video Call App",
    techstack: ["React", "Nodejs", "TailwindCSS", "WebRTC", "Socket.IO"],
    description:
      "Meet is a video calling app that lets users connect through high-quality video and audio. Users can create and join video calls making it ideal for remote meetings, online classes, and virtual gatherings.",
    gitlink: "https://github.com/kush34/video-p2p",
    detailsLink: "/projects/meet",
    image: `${process.env.NEXT_PUBLIC_IMAGE3}`,
    liveLink: "https://video-p2p-one.vercel.app/",
    altImage: "project3-Video p2p web app",
  },
  {
    id: 4,
    title: "Falcon Trading | Paper Trading App",
    techstack: ["React Native", "Supabase", "TailwindCSS"],
    description:
      "It's a beta-stage trading app that enables users to log in, manage funds, monitor market prices, and handle their trading activities—all in a simple, professional interface.",
    detailsLink: "/projects/falcon-trading",
    image: `${process.env.NEXT_PUBLIC_IMAGE4}`,
    altImage: "project4-Paper Trading mobile app",
  },
  {
    id: 5,
    title: "Ecom | Clothing Ecommerce  App",
    techstack: ["React", "Nodejs", "TailwindCSS", "FirebaseAuth"],
    description:
      "Ecom is a fully functional e-commerce web application that includes both frontend and backend stacks, designed to showcase and handle typical online store workflows.",
    detailsLink: "/projects/ecom",
    image: `${process.env.NEXT_PUBLIC_IMAGE5}`,
    gitlink: "https://github.com/kush34/ecom",
    liveLink: "https://ecom-eight-beta.vercel.app/",
    altImage: "project5-Clothing ecommerce web app",
  },
  {
    id: 6,
    title: "KhataChopdi | Finance Guidance App",
    techstack: ["React", "Nodejs", "TailwindCSS", "FirebaseAuth"],
    description:
      "KhataChopdi is a simple and efficient expense tracker designed to help users manage their finances with ease. It allows users to log income and expenses, categorize transactions, and view spending insights.",
    detailsLink: "/projects/khatachopdi",
    image: `${process.env.NEXT_PUBLIC_IMAGE6}`,
    gitlink: "https://github.com/kush34/WiseMon",
    liveLink: "https://wise-mon.vercel.app/",
    altImage: "project5-Expense Tracker web app",
  },
];
const companies: company[] = [
  {
    name: "Speegile Consulting",
    position: "App Developer",
    time: "Sep 2026 – Present",
    points: [
      "Integrated 3+ external APIs/services, including Google Maps, Supabase, and LiveKit.",
      "Implemented map-based doctor discovery handling live patient + doctor locations, route visualization, and location updates.",
      "Reduced unnecessary map re-renders by identifying and optimizing a pulse animation triggering updates roughly 8×/second.",
    ],
    techs: [
      { icon: TbBrandReactNative, label: "React Native" },
      { icon: SiFastapi, label: "FastAPI" },
      { icon: SiPostgresql, label: "PostgreSQL" },
      { icon: DiReact, label: "React" },
      { icon: TbWebhook, label: "Webhooks" },
    ],
    link: "https://www.speegile.com/",
    img_bg: "brightness-0 dark:brightness-100",
    imageLink: "/SpeegileLogo-clean.png",
    altImage: "Speegile company logo",
  },
  {
    name: "AxentraOS",
    position: "Software Intern",
    time: "Mar – May 2026",
    points: [
      "Designed and shipped Billing & Dashboard APIs covering MRR, ARR, NRR, and Top Metrics — enabling real-time financial insights across the platform.",
      "Built a full Referral Program system from scratch — referral code generation, click tracking via webhooks, discount logic, and transactional email triggers for referrers, referees, and merchants across 6+ API endpoints.",
      "Integrated order webhook pipeline to handle referral conversions, coupon validation, and multi-party email dispatch in a single request flow.",
    ],
    techs: [
      { icon: SiDjango, label: "Django" },
      { icon: SiFastapi, label: "FastAPI" },
      { icon: SiPostgresql, label: "PostgreSQL" },
      { icon: DiReact, label: "React" },
      { icon: TbWebhook, label: "Webhooks" },
    ],
    link: "https://axentraos.com/",
    img_bg: "brightness-0 dark:brightness-100",
    imageLink: "/axentra-logo.png",
    altImage: "AxentraOS company logo",
  },
  {
    name: "Ipex Logistics",
    position: "Software Intern",
    time: "Sep – Dec 2025",
    points: [
      "Designed and shipped Dashboard APIs and Notification Services across multiple production projects.",
      "Built backend services using Django and FastAPI — handling REST APIs, background tasks, and business logic.",
      "Integrated multi-partner logistics systems, enabling seamless order tracking and fulfillment across providers.",
    ],
    techs: [
      { icon: SiTypescript, label: "Typescript" },
      { icon: SiNextdotjs, label: "Next.js" },
      { icon: SiPostgresql, label: "PostgreSQL" },
      { icon: GiBearFace, label: "Zustand" },
      { icon: SiPrisma, label: "Prisma" },
    ],
    link: "https://www.ipexlogistics.com/",
    imageLink: "/ipex-logo.png",
    altImage: "Ipex Logistics company logo",
  },
];

const education = [
  {
    name: "Renaissance University",
    position: "B.Tech CSE · CGPA 8.2/10",
    time: "Pursuing",
    link: "https://renaissance.ac.in/",
    img_bg: "dark:invert",
    imageLink: "/ru-black.svg",
    altImage: "Renaissance University Indore logo",
  },
  {
    name: "Microsoft Azure",
    position: "AZ-900: Azure Fundamentals",
    time: "Certified",
    link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
    img_bg: "dark:invert",
    imageLink: "/azure-a.svg",
    altImage: "Microsoft Azure logo",
  },
];
const blogs: blog[] = [
  {
    title: "Understand RAG under 10mins | Retrieval Augmented Generation",
    content:
      "A simple explanation of RAG, vector embeddings, and retrieval using my own local implementation with Python, Ollama, and ChromaDB.",
    time: "24 November 2026",
    link: "/blog/rag",
    slug: "/blog/rag",
    image:
      "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/RAG%201.png",
  },
  {
    title: "My First Interview Experience",
    content: "My Interview experience at a firm in Mumbai",
    time: "04 March 2026",
    link: "/blog/Interview",
    slug: "/blog/Interview",
    image:
      "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/interview.jpg",
  },
  {
    title: "Making an App out of spite | GeoImg",
    content: "Making an app after getting frustated from Ads",
    time: "10 Feb 2026",
    link: "/blog/GeoImg",
    slug: "/blog/GeoImg",
    image: "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/GeoImg.jpeg",
  },
  {
    title:
      "How to be sane when developing complex application | Testing with Jest",
    content:
      "I was doing development on my project and after some time i did some code refactoring and it was simple so i pushed the code to production. The things about pushing code and not testing them is when you make such changes and push it you think you have done is right but some things break and are easy to notice manually.",
    time: "1 Nov 2025",
    link: "/blog/testing",
    slug: "/blog/testing",
    image:
      "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/testing.jpg",
  },
  {
    title: "Suchale | chat application | MERN Stack + Redis",
    content: "Explaining Websocket and Chat App in detail",
    time: "1 Nov 2025",
    link: "/blog/Suchale",
    slug: "/blog/Suchale",
    image: "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/DAIGRAM.png",
  },
  {
    title: "FastAPI | Express to fastAPI Journey",
    content: "understanding fastapi from an express js pov",
    time: "18 March 2026",
    link: "/blog/fastapi",
    slug: "/blog/fastapi",
    image:
      "https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/fastapi.jpg",
  },
];
const reviews: review[] = [
  {
    id: "1",
    name: "Adash Raguvanshi",
    content:
      "gave him a finance project & he met the expectations. The great part is, he carries knowledge about multiple industries which makes it easy to coordinate about projects.",
  },
];
const techList = [
  { name: "React", Icon: FaReact, color: "text-sky-500" },
  { name: "NextJS", Icon: SiNextdotjs, color: "text-zinc-400" },
  { name: "TypeScript", Icon: SiTypescript, color: "text-blue-400" },
  { name: "FastAPI", Icon: SiFastapi, color: "text-green-500" },
  { name: "Django", Icon: BiLogoDjango, color: "text-pink-500" },
  { name: "Nodejs", Icon: FaNodeJs, color: "text-green-400" },
  { name: "Prisma", Icon: SiPrisma, color: "text-zinc-500" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "text-sky-400" },
  { name: "MongoDB", Icon: BiLogoMongodb, color: "text-green-400" },
  { name: "Firebase", Icon: IoLogoFirebase, color: "text-yellow-400" },
  { name: "WebRTC", Icon: SiWebrtc, color: "text-red-400" },
  { name: "Tanstack", Icon: Tanstack, color: "text-yellow-400" },
  { name: "Supabase", Icon: SiSupabase, color: "text-green-400" },
  { name: "PostgresSQL", Icon: SiPostgresql, color: "text-[#6497c1]" },
  { name: "Jest", Icon: SiJest, color: "text-red-500" },
  { name: "Vitest", Icon: SiVitest, color: "text-purple-500" },
  { name: "Docker", Icon: FaDocker, color: "text-[#0974be]" },
  { name: "AWS", Icon: FaAws, color: "text-yellow-400" },
  { name: "CI/CD", Icon: VscGitMerge, color: "text-neutral-600" },
  { name: "Redis", Icon: SiRedis, color: "text-[#d93327]" },
  { name: "Git", Icon: BiGitBranch, color: "text-[#e84d31]" },
  { name: "Socket.IO", Icon: SiSocketdotio, color: "text-[#21af90]" },
];

export { projects, companies, blogs, reviews, techList, education };
