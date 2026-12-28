'use client'
import clsx from "clsx";
import { usePathname } from "next/navigation";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import DiscordIcon from "../Icons/Discord";
import { links } from "@/lib/site";
import HomeIcon from "../Icons/Home";
import GitHubIcon from "../Icons/GitHub";
import GridIcon from "../Icons/Grid";
import ThemeToggle from "./ThemeToggle";
import { useMotionValueEvent, useScroll } from 'motion/react';

const Navigation = () => {
  const currentPath = usePathname();
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHasScrolled(latest > 10);
  });

  const nav = [
    {
      title: "Accueil",
      href: "/",
      icon: HomeIcon
    },
    {
      title: "Projets",
      href: "/projects",
      icon: GridIcon,
      sub: true
    }
  ]

  return (
    <div className="w-full flex items-center justify-center">
      <nav className={clsx("fixed top-1 md:top-2 flex flex-row md:gap-1 bg-card rounded-full px-1 py-1.5 h-12 -mb-12 md:-mb-14 z-10 transition-all ease-(--bezier-jiggle) duration-270", hasScrolled ? "shadow-xl/15 lg:top-3" : "shadow-lg lg:top-6 md:h-14 lg:px-1.5")}>
        <div className={clsx("transition-all ease-(--bezier-jiggle) duration-270 flex items-center gap-2 p-1", hasScrolled ? "lg:w-28" : "w-fit lg:w-32")}>
          <Link href="/" aria-label="maniak, accueil" className="flex items-center gap-3">
            <Image src="/me.png" alt="" width={128} height={128} className="rounded-full min-w-9 w-9 aspect-square" />
            <p className="font-bold leading-tight text-md hidden lg:block">maniak</p>
          </Link>
        </div> 

        {nav.map((item) => (
          <Link key={item.title} href={item.href}
          onClick={(e) => {
            if(currentPath === item.href) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
            className={clsx("font-medium text-md leading-tight px-3.5 h-full flex items-center justify-center gap-1.5 rounded-full cursor-pointer transition-all active:scale-90 hover:scale-105",
              (item.sub ? currentPath.startsWith(item.href) : item.href === currentPath) ? "bg-foreground/7" : "hover:bg-foreground/7 opacity-60", hasScrolled ? "" : "lg:px-5 lg:gap-2" 
            )}
          >
            <item.icon fill="var(--foreground)" className="w-6 h-6" />
            <p className="text-sm md:text-base"> {item.title}</p>
          </Link>
        ))}

        <div className={clsx("w-22 transition-all ease-(--bezier-jiggle) duration-270 items-center justify-end gap-4 p-1 px-4 hidden md:flex", hasScrolled ? "" : "lg:w-28")}>
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="opacity-60 hover:opacity-100 transition-all ease-(--bezier-jiggle) duration-270">
            <GitHubIcon fill="var(--foreground)" className="w-6 h-6" />
          </a>
          <a href={links.discord} target="_blank" rel="noopener noreferrer" aria-label="Discord" className="opacity-60 hover:opacity-100 transition-all ease-(--bezier-jiggle) duration-270">
            <DiscordIcon className="w-5 h-5" />
          </a>
        </div>

        <ThemeToggle />
      </nav>
    </div>
  )
}

export default Navigation
