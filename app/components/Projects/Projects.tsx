'use client';

import { motion } from "motion/react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    icon: "/icon-insecwatch-oeil.svg", banner: "/projects/insecwatch-accueil.jpg", name: "InSecWatch", type: "Sécurité",
    title: "Savoir vite quelles failles nous concernent", info: "React et TypeScript", href: "/projects/insecwatch/",
  },
  {
    icon: "/icon-qamar.png", banner: "/projects/qamar-accueil.jpg", name: "Qamar Ecom", type: "E-commerce",
    title: "Le bot Discord d’une formation, en ligne depuis un an", info: "Python et Docker", href: "/projects/qamar-ecom/",
  },
  {
    icon: "/icon-aurae.svg", banner: "/projects/aurae-accueil.jpg", name: "Aurae", type: "Projet privé",
    title: "Les listes, la porte et les tables d’une boîte de nuit", info: "React, TypeScript et Supabase", href: "/projects/aurae/",
  },
  {
    icon: "/icon-pdm.svg", banner: "/projects/pdm-accueil.jpg", name: "PDM", type: "GTA RP",
    title: "La concession de FlashFA, créée avec KF5", info: "Next.js et MariaDB", href: "/projects/pdm/",
  },
  {
    icon: "/icon-tally.svg", banner: "/projects/tally-accueil.jpg", name: "Tally", type: "GTA RP",
    title: "La compta des entreprises de FlashFA", info: "React, Node.js et Docker", href: "/projects/tally/",
  },
  {
    icon: "/icon-ls.png", banner: "/projects/ls-accueil.jpg", name: "LS Customs", type: "GTA RP",
    title: "Le garage de Los Santos, ouvert jour et nuit", info: "React et TypeScript", href: "/projects/ls-customs/",
  },
  {
    icon: "/icon-docktease.png", banner: "/projects/docktease-accueil.jpg", name: "DockTease", type: "GTA RP",
    title: "Acheter ou louer un bateau à Los Santos", info: "Next.js et Supabase", href: "/projects/docktease/",
  },
  {
    icon: "/icon-streamify.svg", banner: "/projects/streamify-panel.jpg", name: "Streamify", type: "Twitch",
    title: "Tout gérer pendant un live, avec KF5", info: "React et TypeScript", href: "/projects/streamify/",
  },
  {
    icon: "/icon-kfwebhooks.png", banner: "/projects/kfwebhooks-panel.jpg", name: "KF Webhooks", type: "Outil",
    title: "Les messages d’un serveur GTA RP, triés avec KF5", info: "React et TypeScript", href: "/projects/kf-webhooks/",
  },
];

const Projects = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 my-16 w-full lg:w-[136%] max-w-[calc(100vw-20px)]">
    {projects.map((project, index) => (
      <motion.div
        key={project.href}
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', duration: 0.9, bounce: 0.5, delay: 0.4 + index * 0.05 }}
        className="min-w-0"
      >
        <ProjectCard {...project} />
      </motion.div>
    ))}
  </div>
);

export default Projects;
