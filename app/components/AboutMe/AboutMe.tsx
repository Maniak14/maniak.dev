import Link from "next/link";
import Highlight from "../Highlight/Highlight";
import Picture from "../Picture/Picture";

const row = "flex flex-col md:flex-row items-center justify-center gap-16 md:gap-6 lg:gap-12 px-4 lg:px-0";
const copy = "w-full flex flex-col items-start gap-6";
const text = "opacity-85 lg:text-lg text-pretty";

const AboutMe = () => (
  <section className="w-full my-12 flex flex-col gap-16 md:gap-24">
    <div className={row}>
      <div className={copy}>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight"><Highlight>À propos</Highlight> de moi</h2>
        <p className={text}>
          J’aime comprendre comment les choses marchent, alors je touche un peu à tout. Un jour je configure un serveur, le lendemain je fais un site.
        </p>
        <p className={text}>
          En cours, c’est surtout systèmes, réseaux et sécurité. Les sites, je les fais à côté, souvent pour FlashFA, un serveur GTA RP.
        </p>
      </div>
      <div className="lg:mr-[-120px] hidden md:block">
        <Picture src="/projects/tally-accueil.jpg" description="Tally, la compta des entreprises de FlashFA" width={24} />
      </div>
    </div>

    <div className={row}>
      <div className="lg:ml-[-120px]">
        <Picture src="/projects/streamify-panel.jpg" description="Streamify, sur ordinateur et sur téléphone" width={24} rotate={-3} invert />
      </div>
      <div className={copy}>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Souvent <Highlight>à deux</Highlight></h2>
        <p className={text}>
          Je bosse régulièrement avec <a className="link" href="https://kf5.fr" target="_blank" rel="noopener noreferrer">KF5</a>. Ensemble, on a fait <Link className="link" href="/projects/pdm/">PDM</Link>, <Link className="link" href="/projects/streamify/">Streamify</Link> et <Link className="link" href="/projects/kf-webhooks/">KF Webhooks</Link>.
        </p>
      </div>
    </div>
  </section>
);

export default AboutMe;
