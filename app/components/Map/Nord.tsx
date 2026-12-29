'use client';

import { motion } from "motion/react";
import { departements } from "./departements";

const Nord = () => (
  <div className="aspect-square relative -mr-16">
    <svg viewBox="0 0 895 895" aria-hidden className="w-full h-full absolute">
      <defs>
        <radialGradient id="map-fade" cx=".56" cy=".42" r=".56">
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="map-mask"><rect width="895" height="895" fill="url(#map-fade)" /></mask>
      </defs>
      <g mask="url(#map-mask)" stroke="var(--sheet)" strokeWidth={6} strokeLinejoin="round">
        {departements.map(({ code, d }) => (
          <path key={code} d={d} fill="var(--link)" fillOpacity={code === "59" ? 0.28 : 0.1} />
        ))}
      </g>
    </svg>

    {/* Le centre du point (14, 14) tombe sur Lille : 58,2 % et 17,5 % de la carte. */}
    <div className="absolute left-[58.2%] top-[17.5%] -translate-3.5">
      <svg width={55} height={93} fill="none" aria-hidden className="overflow-visible">
        <motion.circle
          cx={14} cy={14} r={10} stroke="var(--link)" strokeOpacity={0.3} strokeWidth={8}
          animate={{ scale: [0, 1.5], opacity: [1, 1, 0] }}
          transition={{ duration: 2, ease: "easeInOut", times: [0, 0.7, 1], repeat: Infinity }}
        />
        <circle cx={14} cy={14} r={7} fill="var(--link)" stroke="var(--sheet)" strokeWidth={2} />
        <motion.path
          className="max-md:hidden"
          stroke="var(--foreground)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
          d="M46 88C22 80 12 62 15 34M6 44 15 33 25 42"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ pathLength: { duration: 0.6, delay: 0.2 }, opacity: { duration: 0.01, delay: 0.2 } }}
        />
      </svg>
      {/* Sur téléphone, le texte passe sous le point : à droite, il sortirait de la carte. */}
      <div className="whitespace-nowrap md:ml-14 md:-mt-4 max-md:absolute max-md:top-8 max-md:left-3.5 max-md:-translate-x-1/2 max-md:text-center">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5, type: "spring" }}
      >
        <p className="font-semibold">je viens d’ici 🏠</p>
        <p className="text-sm opacity-70 -mt-0.5">(vers Lille)</p>
      </motion.div>
      </div>
    </div>
  </div>
);

export default Nord;
