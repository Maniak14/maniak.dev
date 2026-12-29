import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

import { IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import Navigation from "./components/Navigation/Navigation";
import Motion from "./components/Motion";
import { share } from "@/lib/share";

const font = IBM_Plex_Sans({ subsets: ['latin'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

const description = "maniak, étudiant en cybersécurité au CESI (MICSI). Systèmes, réseaux, sécurité et quelques sites.";

export const metadata: Metadata = {
  metadataBase: new URL("https://maniak.dev"),
  title: { default: "maniak", template: "%s · maniak" },
  description,
  ...share({ title: "maniak", description, url: "/" }),
};

// Couleur de la barre à gauche de l’aperçu sur Discord.
export const viewport: Viewport = { themeColor: "#0B6B4F" };

// Avant le premier affichage, pour éviter un flash blanc : choix enregistré, sinon mode clair.
const themeScript = `(() => {
  let theme;
  try { theme = localStorage.getItem("theme"); } catch {}
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={font.className + ' ' + mono.variable + ' antialiased text-foreground bg-background overflow-x-hidden'}>
        <div className="gradient-bg"></div>

        <Motion>
          <Navigation />
          <SmoothScroll />
          {children}
        </Motion>
      </body>
    </html>
  );
}
