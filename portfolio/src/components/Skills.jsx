import { LANGUES, SAVOIR_FAIRE, SKILLS } from "../constants";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

// Couleurs de chaque bandeau, toutes tirées de la palette.
const TONES = {
  mauve: "bg-accent text-ink",
  comp: "bg-comp text-ink",
  paper: "bg-paper text-ink",
  outline: "bg-ink text-accent border-y border-accent",
};
// Inclinaison, sens et vitesse de chaque bandeau, pour qu'ils se croisent.
const MOTION = [
  { rotate: "-rotate-[2.5deg]", anim: "animate-marquee", duration: "38s" },
  { rotate: "rotate-[2deg]", anim: "animate-marquee-reverse", duration: "32s" },
  { rotate: "-rotate-[1deg]", anim: "animate-marquee", duration: "45s" },
  { rotate: "rotate-[3deg]", anim: "animate-marquee-reverse", duration: "36s" },
];

const Tape = ({ group, index }) => {
  const m = MOTION[index % MOTION.length];
  const items = [...group.items, ...group.items, ...group.items, ...group.items];
  return (
    <div
      className={`tape relative -mx-[10vw] ${m.rotate} ${TONES[group.tone]} ${index ? "mt-5 md:mt-12" : ""}`}
      style={{ zIndex: SKILLS.length - index }}
      aria-label={`${group.label} : ${group.items.join(", ")}`}
    >
      <div className="flex overflow-hidden py-3 md:py-4">
        <div className={`tape-track flex w-max ${m.anim}`} style={{ animationDuration: m.duration }} aria-hidden>
          {items.map((item, i) => (
            <span key={i} className="flex items-center whitespace-nowrap font-tape text-2xl uppercase tracking-tight md:text-5xl">
              {i % group.items.length === 0 && (
                <span className="mr-4 font-mono text-[11px] tracking-[0.14em] opacity-70 md:text-xs">
                  [{group.id}] {group.label}
                </span>
              )}
              {item}
              <span className="mx-4 opacity-60 md:mx-6">{"///"}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Skills = () => (
  <section id="competences" className="scroll-mt-24 py-24 md:py-40">
    <SectionHead index="02" title="Compétences" aside="Ça tourne en boucle — survoler pour figer" />
    <div className="relative my-16 py-6 md:my-24 md:py-10">
      {SKILLS.map((g, i) => (
        <Tape key={g.id} group={g} index={i} />
      ))}
    </div>
    <div className="grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-7">
        <span className="label mb-4 block">Savoir-faire —</span>
        <ul className="border-t border-line">
          {SAVOIR_FAIRE.map((s, i) => (
            <li key={s} className="flex items-baseline gap-4 border-b border-line py-3">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg font-light">{s}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
        <span className="label mb-4 block">Langues —</span>
        <dl className="border-t border-line">
          {LANGUES.map((l) => (
            <div key={l.name} className="flex justify-between border-b border-dashed border-line py-3">
              <dt className="text-lg font-light">{l.name}</dt>
              <dd className="font-mono text-xs uppercase tracking-[0.14em] text-dim">{l.level}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

export default Skills;
