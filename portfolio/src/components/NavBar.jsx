import { useEffect, useState } from "react";
import { IDENTITY } from "../constants";

const LINKS = [
  { href: "#projets", label: "projets" },
  { href: "#competences", label: "compétences" },
  { href: "#apropos", label: "à propos" },
  { href: "#parcours", label: "parcours" },
  { href: "#contact", label: "contact" },
];

const bordeauxTime = () =>
  new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(new Date());

const NavBar = () => {
  const [time, setTime] = useState(bordeauxTime());
  useEffect(() => {
    const id = setInterval(() => setTime(bordeauxTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1600px] items-start justify-between px-4 py-5 text-sm text-paper md:px-10">
        <a href="#top" className="leading-tight">
          <span className="block lowercase">{IDENTITY.name}</span>
          <span className="label">Bordeaux — {time}</span>
        </a>
        <ol className="hidden gap-8 md:flex">
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline">
                <span className="label mr-1.5">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="link-underline">
          GitHub ↗
        </a>
      </nav>
    </header>
  );
};

export default NavBar;
