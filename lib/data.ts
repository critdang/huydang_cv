import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import rmtdevImg from "@/public/rmtdev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";
import syncWork from "@/public/syncWork.png";
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "IT Support Technician",
    location: "Nexora IT Services, Ha Noi, Viet Nam",
    description:
      "Provided first-level IT support to 200+ staff, resolving hardware, software, and connectivity issues with average resolution time under 4 hours. Managed user accounts, system access, and device configurations. Coordinated hardware setup, maintenance, and asset management. Troubleshot network connectivity issues and supported security updates and compliance audits.",
    icon: React.createElement(CgWorkAlt),
    date: "July 2024 - December 2024",
  },
  {
    title: "Software Engineer",
    location: "Samsung R&D, Ha Noi, Viet Nam",
    description:
      "Diagnosed and resolved complex software and system issues using structured debugging and root-cause analysis. Provided technical guidance and maintained development environments. Wrote internal documentation to support knowledge sharing and collaborated with hardware and infrastructure teams to resolve system-level issues affecting performance.",
    icon: React.createElement(FaReact),
    date: "Oct 2023 - July 2024",
  },
  {
    title: "Backend Developer",
    location: "Madison Technologies, Da Nang, Viet Nam",
    description:
      "Served as first point of contact for software issues, triaging and resolving bugs. Managed user access controls and system configurations. Conducted unit testing and software integration. Wrote technical documentation for teams and end users. Provided on-site support during implementations and developed automated scripts to streamline IT tasks and improve team workflow.",
    icon: React.createElement(FaReact),
    date: "Apr 2022 - Jun 2023",
  },
] as const;

export const projectsData = [
  {
    slug: "corpcomment",
    title: "CorpComment",
    description:
      "I worked as a full-stack developer on this startup project for 2 years. Users can give public feedback to companies.",
    tags: ["React", "Next.js", "MongoDB", "Tailwind", "Prisma"],
    imageUrl: corpcommentImg,
    githubUrl: "https://github.com/critdang",
  },
  {
    slug: "rmtdev",
    title: "rmtDev",
    description:
      "Job board for remote developer jobs. I was the front-end developer. It has features like filtering, sorting and pagination.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "Redux"],
    imageUrl: rmtdevImg,
    githubUrl: "https://github.com/critdang",
  },
  {
    slug: "syncwork",
    title: "SyncWork",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: syncWork,
    githubUrl: "https://github.com/critdang",
  },
] as const;

export const skillsData = [
  // Operating Systems
  "Windows 10/11",
  "macOS",
  "Linux (Ubuntu)",
  "Linux (CentOS)",
  "iOS",
  "Android",
  // User & Identity Management
  "Active Directory",
  "Microsoft 365 Admin",
  "Google Workspace Admin",
  "Azure AD",
  "MFA Setup",
  "User Onboarding/Offboarding",
  // Networking
  "TCP/IP",
  "DNS",
  "DHCP",
  "Wi-Fi Troubleshooting",
  "VPN Configuration",
  "Network Diagnostics",
  // Remote Support & Ticketing
  "TeamViewer",
  "AnyDesk",
  "Remote Desktop Protocol",
  "Jira Service Management",
  "ServiceNow",
  "Freshdesk",
  // Cybersecurity & Compliance
  "Endpoint Protection",
  "Antivirus/Patch Management",
  "Data Backup & Recovery",
  "Cybersecurity Awareness",
  // Productivity & Cloud
  "Microsoft 365",
  "Google Workspace",
  "AWS (EC2, S3)",
  "SharePoint",
  "OneDrive",
  // Programming & Scripting
  "Python",
  "PowerShell",
  "Bash",
  "JavaScript",
  "TypeScript",
  "Node.js",
  // Databases
  "SQL",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  // Frontend
  "React",
  "Next.js",
  "Tailwind CSS",
  // Other Tools & Skills
  "Git",
  "System Administration",
  "Technical Documentation",
  "Automation",
] as const;
