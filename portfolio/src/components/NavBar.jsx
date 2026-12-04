import { useEffect, useRef, useState } from "react";
import { IDENTITY } from "../constants";

const LINKS = [
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#apropos", label: "À propos" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

const bordeauxTime = () =>
  new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(new Date());

const NavBar = () => {
  const [time, setTime] = useState(bordeauxTime());
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const linkRefs = useRef({});
  const listRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setTime(bordeauxTime()), 30000);
    return () => clearInterval(id);
  }, []);

  // Barre masquée en descendant, réaffichée en remontant.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 160 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section visible à l'écran : sert à placer l'indicateur mauve.
  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Position de l'indicateur mesurée par rapport à la liste, et recalculée
  // quand la taille des liens change (chargement des polices, redimensionnement).
  useEffect(() => {
    const place = () => {
      const el = linkRefs.current[active];
      const list = listRef.current;
      if (!el || !list) return setBar({ left: 0, width: 0 });
      const a = el.getBoundingClientRect();
      const b = list.getBoundingClientRect();
      setBar({ left: a.left - b.left, width: a.width });
    };
    place();
    const ro = new ResizeObserver(place);
    if (listRef.current) ro.observe(listRef.current);
    Object.values(linkRefs.current).forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [active]);

  return (
    <header
      className={`nav-enter fixed inset-x-0 top-0 z-50 border-b bg-ink/85 backdrop-blur-md transition-[transform,border-color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "border-accent/25" : "border-transparent"}`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-start justify-between px-4 py-5 text-sm text-paper md:px-10">
        <a href="#top" className="nav-item leading-tight" style={{ "--i": 0 }}>
          <span className="block">{IDENTITY.name}</span>
          <span className="label">Bordeaux — {time}</span>
        </a>
        <ul ref={listRef} className="relative hidden gap-8 md:flex">
          {LINKS.map((l, i) => (
            <li key={l.href} className="nav-item" style={{ "--i": i + 1 }}>
              <a
                href={l.href}
                ref={(el) => (linkRefs.current[l.href] = el)}
                className={`link-underline transition-colors duration-300 ${active === l.href ? "text-accent" : ""}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-0 h-px bg-accent transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{ transform: `translateX(${bar.left}px)`, width: bar.width, opacity: bar.width ? 1 : 0 }}
          />
        </ul>
        <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="nav-item link-underline" style={{ "--i": 6 }}>
          GitHub ↗
        </a>
      </nav>
    </header>
  );
};

export default NavBar;
