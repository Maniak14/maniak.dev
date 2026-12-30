'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "../Button/Button";
import DiscordIcon from "../Icons/Discord";
import GitHubIcon from "../Icons/GitHub";
import GridIcon from "../Icons/Grid";
import GlyphText from "../GlyphText/GlyphText";
import Highlight from "../Highlight/Highlight";
import { links } from "@/lib/site";

const recent = [
  { name: "InSecWatch", word: "InSecWatch", icon: "/icon-insecwatch-oeil.svg", href: "/projects/insecwatch/" },
  { name: "Qamar Ecom", word: "Qamar", icon: "/icon-qamar.png", href: "/projects/qamar-ecom/" },
  { name: "PDM", word: "PDM", icon: "/icon-pdm.svg", href: "/projects/pdm/" },
  { name: "Aurae", word: "Aurae", icon: "/icon-aurae.svg", href: "/projects/aurae/" },
  { name: "Tally", word: "Tally", icon: "/icon-tally.svg", href: "/projects/tally/" },
  { name: "LS Customs", word: "LSCustoms", icon: "/icon-ls.png", href: "/projects/ls-customs/" },
  { name: "DockTease", word: "DockTease", icon: "/icon-docktease.png", href: "/projects/docktease/" },
  { name: "Streamify", word: "Streamify", icon: "/icon-streamify.svg", href: "/projects/streamify/" },
  { name: "KF Webhooks", word: "KFWebhooks", icon: "/icon-kfwebhooks.png", href: "/projects/kf-webhooks/" },
];

const from = { scale: 0.9, opacity: 0, y: 40 };
const to = { scale: 1, opacity: 1, y: 0 };
const spring = (delay: number) => ({ type: 'spring', duration: 0.9, bounce: 0.5, delay }) as const;

export default function Hero() {
  const [word, setWord] = useState("maniak");

  return (
    <div className="w-full items-center justify-center flex flex-col gap-5">
      <GlyphText text={word} className="w-full h-48 md:h-72 mt-14 md:mt-12 lg:mt-4" />

      <motion.h1
        initial={from}
        animate={to}
        transition={spring(0.1)}
        className="text-3xl md:text-[2.5rem] tracking-tight leading-[2.8rem] md:leading-[3.2rem] text-center text-balance"
      >
        <span className="sr-only">maniak. </span>
        <Highlight delay={0.2}>Systèmes</Highlight>, réseaux, sécurité, et un peu
        de <Highlight delay={0.5} className="vl-light">code</Highlight> aussi
      </motion.h1>

      <motion.p className="text-center max-w-2xl text-pretty" initial={from} animate={to} transition={spring(0.2)}>
        Moi, c’est maniak, étudiant en cybersécurité au CESI (MICSI). Je touche à un peu tout : les serveurs, le réseau, la sécurité, et les sites que je fais à côté.
      </motion.p>

      <motion.div className="flex gap-2 flex-wrap justify-center" initial={from} animate={to} transition={spring(0.3)}>
        <Button leading={<GridIcon />} href="/projects/">Voir mes projets</Button>
        <Button href={links.discord} target="_blank" rel="noopener noreferrer" variant="outlined" leading={<DiscordIcon className="w-5 h-5" />}>Discord</Button>
        <Button href={links.github} target="_blank" rel="noopener noreferrer" variant="outlined" leading={<GitHubIcon className="w-6 h-6" />} className="max-sm:hidden">GitHub</Button>
      </motion.div>

      <motion.div className="flex gap-4 flex-col items-center mt-2" initial={from} animate={to} transition={spring(0.4)}>
        <p className="opacity-70">Mes derniers projets</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 items-center" onPointerLeave={() => setWord("maniak")}>
          {recent.map((site) => (
            <Link
              key={site.name}
              href={site.href}
              className="flex items-center gap-2 font-semibold text-lg tracking-tight opacity-80 hover:opacity-100 transition-opacity"
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setWord(site.word); }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setWord(site.word); }}
              onBlur={() => setWord("maniak")}
            >
              <Image src={site.icon} alt="" width={28} height={28} className="w-7 h-7 rounded-md object-contain" />
              {site.name}
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
