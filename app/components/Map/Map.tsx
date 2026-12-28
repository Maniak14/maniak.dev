import Nord from "./Nord";
import Highlight from "../Highlight/Highlight";
import Picture from "../Picture/Picture";
import { links } from "@/lib/site";

const Map = () => (
  <section className="flex flex-col w-full relative overflow-hidden md:overflow-visible">
    <Nord />

    <div className="absolute top-32 -left-45 hidden lg:block">
      <Picture src="/projects/ls-mobile.jpg" description="LS Customs, sur téléphone" invert portrait />
    </div>

    <div className="w-[80%] lg:w-[57%] px-4 lg:px-0 -mt-16 md:-mt-32 lg:-mt-64 flex flex-col items-start gap-6 relative">
      <h2 className="text-4xl lg:text-5xl font-semibold"><Highlight>Salut !</Highlight></h2>
      <p className="opacity-85 lg:text-lg text-pretty">
        Je viens du Nord, du côté de Cambrai. Pour me parler, le plus simple c’est <a className="link" href={links.discord} target="_blank" rel="noopener noreferrer">Discord</a>.
      </p>
    </div>
  </section>
);

export default Map;
