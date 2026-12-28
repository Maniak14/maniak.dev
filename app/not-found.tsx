import Link from "next/link";
import Footer from "./components/Footer/Footer";
import GlyphText from "./components/GlyphText/GlyphText";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen items-center pt-3 md:pt-5 lg:pt-12 overflow-x-hidden gap-8 pb-4 px-3 md:px-6 lg:px-0">
      <main className="flex w-full max-w-4xl flex-col items-center gap-4 p-6 lg:p-16 bg-sheet rounded-2xl lg:rounded-3xl text-center">
        <GlyphText text="404" className="w-full h-48 md:h-72 mt-14 lg:mt-4" />
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Cette page n’existe pas</h1>
        <p>L’adresse est fausse, ou la page a été retirée.</p>
        <Link href="/" className="link">Retour à l’accueil</Link>
      </main>
      <Footer />
    </div>
  );
}
