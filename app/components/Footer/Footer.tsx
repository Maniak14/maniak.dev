import GitHubIcon from "../Icons/GitHub";
import DiscordIcon from "../Icons/Discord";
import { links } from "@/lib/site";

const External = ({ href, children, className }: { href: string; children: React.ReactNode; className: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
);

export default function Footer() {
  const contact = "flex gap-3 items-center font-medium hover:text-[#7FDDBB] transition-colors";
  const credit = "link-hidden-stale text-white";

  return (
    <footer className="w-full bg-[#10241D] text-white min-w-0 max-w-4xl rounded-2xl lg:rounded-3xl p-8 md:p-10 lg:p-20 gap-10 flex flex-col">
      <p className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-balance">
        Une idée de site ou un bug à signaler&nbsp;? <span className="text-[#7FDDBB] font-medium">Viens en parler.</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-5 sm:gap-10">
        <External href={links.discord} className={contact}><DiscordIcon className="w-7 h-7 text-[#7FDDBB]" />Discord</External>
        <External href={links.github} className={contact}><GitHubIcon className="w-8 h-8" fill="#7FDDBB" />GitHub</External>
      </div>

      <p className="text-white/70 text-sm">
        © 2026 maniak, tous droits réservés sur le contenu.<br />
        Site basé sur le <External href="https://github.com/ecnivtwelve/vincelinise.com" className={credit}>portfolio open source de Vince Linise</External> et
        sa <External href="https://github.com/kf5-io/kf5.fr" className={credit}>version par KF5</External>, modifié par maniak.
        Le <External href={links.source} className={credit}>code</External> est sous <External href="https://www.gnu.org/licenses/gpl-3.0.html" className={credit}>licence GPL-3.0</External>.
      </p>
    </footer>
  );
}
