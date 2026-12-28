import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import AboutMe from "./components/AboutMe/AboutMe";
import Map from "./components/Map/Map";
import Formation from "./components/Formation/Formation";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center pt-3 md:pt-5 lg:pt-12 overflow-x-hidden gap-8 pb-4 px-3 md:px-6 lg:px-0">
      <main className="flex min-w-0 w-full max-w-4xl flex-col items-center p-3 md:p-6 lg:p-16 pb-12 lg:pb-16 bg-sheet rounded-2xl lg:rounded-3xl">
        <Hero />
        <Projects />
        <Skills />
        <AboutMe />
        <Map />
        <Formation />
      </main>
      <Footer />
    </div>
  );
}
