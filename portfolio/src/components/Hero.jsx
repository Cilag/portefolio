import { motion, useReducedMotion } from "framer-motion";
import { CONTACT, IDENTITY, PROJECTS, SKILLS } from "../constants";
import { SKILL_ICONS } from "../constants/icons";
import profilePic from "../assets/guillaumeProfile.jpg";

// Premier écran en tuiles (« bento HUD ») : qui, quoi, preuves chiffrées, contact.

const services = PROJECTS.filter((p) => p.category === "Service").length;
const featured = PROJECTS.find((p) => p.title === "Homelab Proxmox");
const ticker = SKILLS.flatMap((g) => g.items.slice(0, 5));

const STATS = [
  { value: String(PROJECTS.length), unit: "projets", note: "homelab, services et applis" },
  { value: String(services), unit: "services", note: "auto-hébergés et supervisés" },
  { value: "176", unit: "s", note: "pour reconstruire un service à neuf" },
  { value: "1", unit: "commande", note: "pour déployer une pile" },
];

const Corners = () => (
  <>
    <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/70" />
    <span aria-hidden className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/70" />
    <span aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/70" />
    <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/70" />
  </>
);

const Tile = ({ children, className = "", tag, delay = 0, bare = false, as: As = "div", ...rest }) => {
  const reduce = useReducedMotion();
  const MotionAs = motion[As] || motion.div;
  return (
    <MotionAs
      className={`relative overflow-hidden border border-line bg-[#141218] ${bare ? "" : "p-5 md:p-6"} ${className}`}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      <Corners />
      {tag && <span className="label mb-4 block">[{tag}]</span>}
      {children}
    </MotionAs>
  );
};

const Hero = () => (
  <section id="top" className="relative isolate pb-16 pt-28 md:pt-32">
    <div aria-hidden className="pointer-events-none absolute -right-[20vw] top-0 -z-10 h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(180,151,240,0.16),rgba(107,79,168,0.05)_45%,transparent_70%)] md:h-[45vw] md:w-[45vw]" />

    <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
      {/* Identité */}
      <Tile className="col-span-2 flex flex-col justify-between md:col-span-8 md:row-span-2 md:min-h-[420px]" tag="00 · identité">
        <div>
          <span className="label flex items-center gap-2 text-paper">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-comp" />
            {IDENTITY.status}, disponible
          </span>
          <h1 className="mt-6 font-display text-[19vw] leading-[0.85] tracking-[-0.02em] md:text-[9.5vw] xl:text-[150px]">
            Guillaume
            <span className="block italic text-accent">Ozoux.</span>
          </h1>
        </div>
        <p className="mt-8 max-w-xl text-lg font-light leading-snug text-paper/90 md:text-xl">
          {IDENTITY.role}. Je construis, documente et fais tourner ma propre infrastructure, des sauvegardes qui se restaurent vraiment aux services qui se surveillent tout seuls.
        </p>
      </Tile>

      {/* Portrait */}
      <Tile bare className="col-span-1 md:col-span-4 md:row-span-2" delay={0.1}>
        <img
          src={profilePic}
          alt="Portrait de Guillaume Ozoux"
          className="h-full max-h-[460px] w-full object-cover grayscale md:max-h-none"
        />
        <span className="label absolute bottom-3 left-3 bg-ink/80 px-2 py-1 text-paper">{IDENTITY.city}</span>
      </Tile>

      {/* Contact rapide (mobile : à côté du portrait) */}
      <Tile as="a" href="#contact" className="group col-span-1 flex flex-col justify-between border-comp/40 bg-comp text-ink md:hidden" delay={0.15}>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">[contact]</span>
        <span className="font-tape text-2xl uppercase leading-none">Écris-moi →</span>
      </Tile>

      {/* Chiffres */}
      {STATS.map((s, i) => (
        <Tile key={s.unit} className="col-span-1 md:col-span-3" delay={0.15 + i * 0.05}>
          <p className="font-tape text-4xl leading-none md:text-5xl">
            {s.value}
            <span className="ml-1.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">{s.unit}</span>
          </p>
          <p className="mt-3 text-sm text-dim">{s.note}</p>
        </Tile>
      ))}

      {/* Projet phare */}
      <Tile as="a" href="#projets" className="group col-span-2 md:col-span-5" tag="projet phare" delay={0.35}>
        <h2 className="font-display text-4xl leading-none md:text-5xl">
          {featured.title} <span className="inline-block text-accent transition-transform group-hover:translate-x-1">→</span>
        </h2>
        <p className="mt-3 max-w-md text-dim">{featured.summary} Proxmox, LXC, Docker Compose, secrets chiffrés et CI à chaque push.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {featured.technologies.map((t) => (
            <span key={t} className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/80">{t}</span>
          ))}
        </div>
      </Tile>

      {/* Compétences en bandeau */}
      <Tile as="a" href="#competences" className="tape col-span-2 flex flex-col justify-between md:col-span-4" tag="stack" delay={0.4}>
        <div className="-mx-5 overflow-hidden border-y border-line bg-accent py-3 text-ink md:-mx-6">
          <div className="tape-track flex w-max animate-marquee gap-6 pr-6">
            {[...ticker, ...ticker].map((name, i) => {
              const Icon = SKILL_ICONS[name];
              return (
                <span key={i} className="flex items-center gap-2 font-tape text-lg uppercase">
                  {Icon && <Icon aria-hidden className="h-4 w-4" />}
                  {name}
                </span>
              );
            })}
          </div>
        </div>
        <p className="mt-4 flex items-center justify-between text-sm text-dim">
          <span>Systèmes, réseau, automatisation, dev</span>
          <span className="text-paper">voir tout →</span>
        </p>
      </Tile>

      {/* Contact rapide (bureau) */}
      <Tile as="a" href={`mailto:${CONTACT.email}`} className="group hidden flex-col justify-between bg-comp text-ink md:col-span-3 md:flex" delay={0.45}>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">[contact]</span>
        <span className="mt-6 font-tape text-3xl uppercase leading-[0.95]">
          Écris-moi <span className="inline-block transition-transform group-hover:translate-x-1">↗</span>
        </span>
        <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em]">Alternance infra · Bordeaux</span>
      </Tile>
    </div>
  </section>
);

export default Hero;
