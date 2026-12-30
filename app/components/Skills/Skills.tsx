'use client';

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { motion } from 'motion/react';
import clsx from "clsx";

const A = ({ to, children }: { to: string; children: React.ReactNode }) => <Link className="link" href={`/projects/${to}/`}>{children}</Link>;

const skills = [
  {
    slug: "systems", icon: "/comp-linux.svg", title: "Systèmes", type: "Linux, Docker",
    detail: <>J’installe et je gère mes propres serveurs Linux. C’est là que tournent <A to="tally">Tally</A>, <A to="docktease">DockTease</A> et d’autres projets.</>,
  },
  {
    slug: "network", icon: "/comp-cisco.svg", title: "Réseaux", type: "Cisco",
    detail: <>Du routage, des VLAN, des switchs à configurer. J’ai suivi la formation Cisco et je continue avec des labos.</>,
  },
  {
    slug: "security", icon: "/comp-security.svg", title: "Sécurité", type: "Root-Me, Hack The Box",
    detail: <>C’est ce que j’étudie en ce moment. J’ai fait <A to="insecwatch">InSecWatch</A> pour suivre les failles, et je m’entraîne sur Root-Me et Hack The Box.</>,
  },
  {
    slug: "web", icon: "/comp-react.svg", title: "Sites web", type: "React, Next.js",
    detail: <>Je fais des sites et des outils en ligne, comme <A to="aurae">Aurae</A>, <A to="pdm">PDM</A>, <A to="tally">Tally</A> ou <A to="docktease">DockTease</A>.</>,
  },
  {
    slug: "python", icon: "/comp-python.svg", title: "Python", type: "Bots et scripts",
    detail: <>Pratique pour faire un bot Discord, comme celui de <A to="qamar-ecom">Qamar Ecom</A>, ou automatiser ce que je n’ai pas envie de refaire à la main.</>,
  },
];

const Skills = () => {
  const [selected, setSelected] = useState("systems");

  return (
    <section className="w-full mt-2 mb-12 flex-col flex gap-4 px-4 lg:px-0">
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Ce que j’utilise</h2>

      <div className="w-full flex gap-2 flex-col lg:flex-row mt-4">
        {skills.map((skill, index) => {
          const active = skill.slug === selected;
          return (
            <motion.div
              key={skill.slug}
              className="flex-1 min-w-0"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.7, type: 'spring' }}
            >
              <button
                type="button"
                aria-pressed={active}
                aria-controls="skill-detail"
                onClick={() => setSelected(skill.slug)}
                className={clsx(
                  "w-full h-full flex p-4 flex-row lg:flex-col items-center justify-start bg-card border shadow-md rounded-xl gap-4 lg:gap-0 hover:shadow-lg hover:-translate-y-1 transition-all duration-150 cursor-pointer active:scale-95",
                  active ? "border-(--link)" : "border-neutral-300 hover:border-neutral-400",
                )}
              >
                <Image src={skill.icon} alt="" width={40} height={40} className="w-10 h-10" />
                <span className="lg:mt-3 gap-1 flex flex-col items-start lg:items-center">
                  <span className="lg:text-center text-lg font-semibold leading-6 tracking-tight">{skill.title}</span>
                  <span className="lg:text-center text-sm opacity-70">{skill.type}</span>
                </span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Tous les textes occupent la même case : le cadre garde la hauteur du plus long et rien ne bouge en dessous. */}
      <div id="skill-detail" aria-live="polite" className="grid items-center bg-card rounded-xl border border-neutral-300 shadow-md p-6 lg:p-10">
        {skills.map((skill) => (
          <p
            key={skill.slug}
            className={clsx(
              "[grid-area:1/1] text-lg lg:text-xl leading-relaxed text-pretty transition-[opacity,translate] motion-reduce:transition-none",
              skill.slug === selected ? "duration-300" : "invisible opacity-0 translate-y-2 duration-0",
            )}
          >
            {skill.detail}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Skills;
