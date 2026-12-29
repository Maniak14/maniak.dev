import type { Metadata } from "next";

interface Share {
  title: string;
  description: string;
  url: string;
  image?: { url: string; width?: number; height?: number; alt: string };
}

// Aperçu affiché quand on partage un lien (Discord, WhatsApp, X…).
// Next remplace openGraph en entier d'une page à l'autre : chaque page doit donc redonner tout l'aperçu.
export function share({ title, description, url, image }: Share): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [image ?? { url: "/partage.png", width: 1200, height: 630, alt: "maniak : systèmes, réseaux, sécurité, et un peu de code aussi" }];
  return {
    openGraph: { title, description, url, siteName: "maniak.dev", locale: "fr_FR", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
