import React from "react";

/*icons */
import { FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaGithub, FaAngular, FaSass } from "react-icons/fa";
import { RiJavascriptFill } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTypescript, SiTailwindcss, SiReactivex, SiJest, SiJasmine, SiAzuredevops, SiSwagger } from "react-icons/si";
import { CgFigma } from "react-icons/cg";

import { MdOutlineDeveloperMode } from "react-icons/md";
import { CgIfDesign } from "react-icons/cg";
import { FaComputer } from "react-icons/fa6";
import { BsChatDots } from "react-icons/bs";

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
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const; /*as const olmadan string olarak görünüyor ve alınıyor as const ile daha kesin ve direkt objeleri (name,hash) yolluyo*/
/*not just any string but specifically thsi strings ->as const ile only read yaparız*/

export const skillsData = [
  { id: 1, title: "Angular", icon: React.createElement(FaAngular, { color: "#E84135" }) },
  { id: 2, title: "TypeScript", icon: React.createElement(SiTypescript, { color: "#007ACC" }) },
  { id: 3, title: "JavaScript", icon: React.createElement(RiJavascriptFill, { color: "#F0DC4E" }) },
  { id: 4, title: "React", icon: React.createElement(FaReact, { color: "#68DAF8" }) },
  { id: 5, title: "Next.js", icon: React.createElement(TbBrandNextjs, { color: "#000000" }) },
  { id: 14, title: "RxJS", icon: React.createElement(SiReactivex, { color: "#B7178C" }) },
  { id: 6, title: "HTML", icon: React.createElement(FaHtml5, { color: "#ED5D29" }) },
  { id: 7, title: "CSS", icon: React.createElement(FaCss3Alt, { color: "#1572B7" }) },
  { id: 8, title: "SCSS", icon: React.createElement(FaSass, { color: "#CD6799" }) },
  { id: 9, title: "Tailwind", icon: React.createElement(SiTailwindcss, { color: "#1EB4B2" }) },
  { id: 10, title: "Bootstrap", icon: React.createElement(FaBootstrap, { color: "#7811F2" }) },
  { id: 11, title: "Figma", icon: React.createElement(CgFigma, { color: "#B056F7" }) },
  { id: 12, title: "Git", icon: React.createElement(FaGithub, { color: "#1A1818" }) },
  { id: 15, title: "Azure DevOps (CI)", icon: React.createElement(SiAzuredevops, { color: "#0078D7" }) },
  { id: 16, title: "Jest", icon: React.createElement(SiJest, { color: "#C21325" }) },
  { id: 17, title: "Jasmine", icon: React.createElement(SiJasmine, { color: "#8A4182" }) },
  { id: 18, title: "Swagger", icon: React.createElement(SiSwagger, { color: "#85EA2D" }) },
] as const;


export const experiencesData = [
  {
    title: "Software Engineer (Frontend & UI/UX)",
    company: "SOSMART Technology",
    link: "",
    description:
      "Develop the front end of MiaMED, a hospital information system used in 9 hospitals, with Angular 20, TypeScript, RxJS, PrimeNG and SCSS, contributing to 45 of its 57 modules. Turn requirements into Figma designs and pixel-perfect, responsive screens; built integration screens for national health systems (E-Nabız, Medula); created 250+ reusable components and API services. Took part in the migration to modern Angular (standalone components, Signals, OnPush) and implemented a five-language interface with right-to-left support for Arabic.",
    icon: React.createElement(FaAngular),
    date: "September 2024 - Present (Frontend Intern: Sep 2023 - Jul 2024)",
  },
  {
    title: "Full Stack Developer (Freelance)",
    company: "Pro WhatsApp",
    link: "",
    description:
      "Designed in Figma and built end to end with React a bulk WhatsApp messaging tool for small businesses. Worked directly with clients to gather requirements, demo progress and turn their feedback into new features.",
    icon: React.createElement(BsChatDots),
    date: "October 2022 - September 2023",
  },
  {
    title: "Web Development Intern",
    company: "Deka Elektronik",
    link: "https://www.dekaelectronic.com/tr/",
    description:
      "Built Angular and React applications and turned UI designs into responsive pages.",
    icon: React.createElement(CgIfDesign),
    date: "August - September 2023",
  },
  {
    title: "Web Development Intern",
    company: "TCI Cabin Interior (Turkish Technic)",
    link: "https://turkishtechnic.com/",
    description:
      "Supported UI development for the tablets used in passenger seats: designed prototypes in Figma and built React screens with Bootstrap, connected to backend APIs.",
    icon: React.createElement(FaComputer),
    date: "January - March 2023",
  },
  {
    title: "Software Development Intern",
    company: "Mezopotamya Living Lab",
    link: "https://www.mezopotamyall.com/",
    description:
      "Built web pages with HTML, CSS and JavaScript fundamentals, based on wireframes and UI mockups designed in Figma.",
    icon: React.createElement(MdOutlineDeveloperMode),
    date: "June - September 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Talksy",
    description:
      "AI phone and messaging assistant for businesses. Supported Angular front-end development as a freelancer.",
    tags: ["Angular", "TypeScript", "Freelance"],
    github: "",
    live: "https://talksyai.net",
  },
  {
    title: "Foodlex",
    description:
      "Dietitian platform for managing client records and meal plans. Supported Next.js front-end development as a freelancer.",
    tags: ["Next.js", "React", "Freelance"],
    github: "",
    live: "https://foodlex.co",
  },
  {
    title: "VoText",
    description:
      "Speech-to-text app for iPhone and iPad. Supported front-end development of the rebuilt app in Swift.",
    tags: ["Swift", "iOS", "Freelance"],
    github: "",
    live: "https://votext.app",
  },
] as const;
