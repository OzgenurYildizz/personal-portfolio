import React from "react";

/*icons */
import { FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaGithub, FaJava, FaAngular, FaSass } from "react-icons/fa";
import { RiJavascriptFill } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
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
  { id: 6, title: "HTML", icon: React.createElement(FaHtml5, { color: "#ED5D29" }) },
  { id: 7, title: "CSS", icon: React.createElement(FaCss3Alt, { color: "#1572B7" }) },
  { id: 8, title: "SCSS", icon: React.createElement(FaSass, { color: "#CD6799" }) },
  { id: 9, title: "Tailwind", icon: React.createElement(SiTailwindcss, { color: "#1EB4B2" }) },
  { id: 10, title: "Bootstrap", icon: React.createElement(FaBootstrap, { color: "#7811F2" }) },
  { id: 11, title: "Figma", icon: React.createElement(CgFigma, { color: "#B056F7" }) },
  { id: 12, title: "Git", icon: React.createElement(FaGithub, { color: "#1A1818" }) },
  { id: 13, title: "Java", icon: React.createElement(FaJava, { color: "#E84135" }) },
] as const;


export const experiencesData = [
  {
    title: "Frontend Developer & UI/UX Designer",
    company: "SOSMART Technology",
    link: "",
    description:
      "Develop and maintain front-end features of MiaMED, a web-based hospital information management system with 50+ clinical and administrative modules, using Angular, TypeScript, PrimeNG and Bootstrap. Design screens and user flows in Figma, build reusable components from the shared UI library, connect screens to REST APIs through Swagger-generated TypeScript clients and support a multilingual interface (5 languages) with ngx-translate. Work in an Agile team with Git and Azure DevOps.",
    icon: React.createElement(FaAngular),
    date: "September 2024 - Present (Intern: Sep 2023 - Jul 2024)",
  },
  {
    title: "Freelance Frontend Developer & UI/UX Designer",
    company: "Pro WhatsApp",
    link: "",
    description:
      "Designed the interface and user flows of a bulk messaging tool that lets small businesses send regular WhatsApp messages to large customer lists, and built front-end screens for managing customer lists and scheduled messages.",
    icon: React.createElement(BsChatDots),
    date: "May - August 2023",
  },
  {
    title: "Computer Engineering Intern",
    company: "Deka Electronic",
    link: "https://www.dekaelectronic.com/tr/",
    description:
      "Built practice web applications with Angular and React to learn component-based front-end development, and turned UI designs into responsive pages with HTML, CSS and JavaScript.",
    icon: React.createElement(CgIfDesign),
    date: "August - September 2023",
  },
  {
    title: "Frontend Development Intern",
    company: "Turkish Technic | TCI Aircraft Interiors",
    link: "https://turkishtechnic.com/",
    description:
      "Learned UI/UX fundamentals and designed practice screens and prototypes in Figma, then built them as working pages with HTML, CSS and JavaScript.",
    icon: React.createElement(FaComputer),
    date: "January - April 2023",
  },
  {
    title: "Web Development Intern",
    company: "Mezopotamya Living Lab",
    link: "https://www.mezopotamyall.com/",
    description:
      "Designed wireframes and UI mockups in Figma, used Photoshop for basic image editing and built simple web pages based on these designs.",
    icon: React.createElement(MdOutlineDeveloperMode),
    date: "August - October 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Personal Portfolio",
    description:
      "This website. A responsive single-page portfolio with dark mode, scroll-based navigation, animations and a working contact form that sends email through a Next.js Server Action.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend"],
    github: "https://github.com/OzgenurYildizz/personal-portfolio",
    live: "https://personal-portfolio-nu-woad.vercel.app/",
  },
  {
    title: "Mia DataTable",
    description:
      "A product data table that loads data from a REST API with server-side pagination kept in the URL, page-size controls and live search, built with PrimeReact components.",
    tags: ["Next.js", "React", "PrimeReact", "Tailwind CSS", "REST API"],
    github: "https://github.com/OzgenurYildizz/mia-dataTable",
    live: "",
  },
  {
    title: "Bird",
    description:
      "A 2D arcade game made in Unity: tap to fly through randomly spawned obstacles, with scoring, game-over logic, moving clouds and a sound on/off toggle.",
    tags: ["Unity", "C#", "Game Development"],
    github: "https://github.com/OzgenurYildizz/Bird",
    live: "",
  },
  {
    title: "Bank Application",
    description:
      "A desktop banking app with user login, deposit and withdrawal, EFT transfers with receipts, and a currency and gold exchange screen.",
    tags: ["Java", "Swing", "OOP"],
    github: "https://github.com/OzgenurYildizz/BankApplication",
    live: "",
  },
] as const;
