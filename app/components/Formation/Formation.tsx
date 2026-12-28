'use client';

import Image from "next/image";
import { motion } from "motion/react";

const formations = [
  { title: "Mastère MICSI", year: "2026 à aujourd’hui", text: "Manager en infrastructures et cybersécurité des systèmes d’information." },
  { title: "Bachelor systèmes et réseaux", year: "2025 à 2026", text: "Administration de serveurs, réseaux et sécurité, en alternance." },
];

const Formation = () => (
  <section className="w-full pt-24 flex flex-col gap-10 px-4 lg:px-0">
    <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Ma formation</h2>
    {formations.map((item, index) => (
      <motion.div
        key={item.title}
        className="flex gap-4"
        initial={{ scale: 0.95, y: 50, opacity: 0 }}
        whileInView={{ scale: 1, y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', duration: 0.9, delay: index * 0.05 }}
      >
        <Image src="/logo-cesi.png" alt="" width={56} height={56} className="w-14 h-14 shrink-0 rounded-lg border border-neutral-300 shadow-sm bg-white object-contain" />
        <div>
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="font-semibold"><a className="link-hidden" href="https://www.cesi.fr/" target="_blank" rel="noopener noreferrer">CESI</a></p>
          <p className="opacity-70">{item.year}</p>
          <p className="mt-3">{item.text}</p>
        </div>
      </motion.div>
    ))}
  </section>
);

export default Formation;
