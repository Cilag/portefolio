import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "../constants";
import { PROJECT_ICONS, DEVICE_ICONS } from "../constants/icons";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const FILTERS = ["Tout", "Infrastructure", "Service", "Application"];
const pad = (n) => String(n).padStart(2, "0");

const ProjectIcon = ({ title }) => {
  const C = PROJECT_ICONS[title];
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-accent transition-colors group-hover:border-accent md:h-14 md:w-14">
      {C && <C className="h-5 w-5 md:h-7 md:w-7" aria-hidden />}
    </span>
  );
};

const DeviceIcon = ({ name }) => {
  const C = DEVICE_ICONS[name.split(" ")[0]];
  return C ? <C className="h-3.5 w-3.5" aria-hidden /> : null;
};

const ProjectRow = ({ project, number, open, onToggle }) => (
  <li className="border-b border-line">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="group grid w-full grid-cols-12 items-baseline gap-x-4 py-6 text-left transition-colors md:py-8"
    >
      <span className="label col-span-2 transition-colors group-hover:text-accent md:col-span-1">({pad(number)})</span>
      <span className="col-span-10 flex items-center gap-4 font-display text-4xl leading-none transition-transform duration-500 group-hover:translate-x-3 md:col-span-6 md:gap-6 md:text-6xl">
        <ProjectIcon title={project.title} />
        <span>{project.title}</span>
      </span>
      <span className="col-span-5 col-start-3 mt-3 text-sm text-dim md:col-span-2 md:col-start-auto md:mt-0">
        {project.category}
      </span>
      <span className="col-span-3 mt-3 text-sm text-dim md:col-span-2 md:mt-0">{project.year}</span>
      <span
        className={`col-span-2 mt-3 text-right text-2xl transition-transform duration-500 md:col-span-1 md:mt-0 ${open ? "rotate-45 text-accent" : "group-hover:text-accent"}`}
        aria-hidden
      >
        +
      </span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          className="overflow-hidden"
        >
          <div className="grid grid-cols-12 gap-x-4 gap-y-6 pb-10">
            <p className="col-span-12 font-display text-2xl italic text-accent md:col-span-4 md:col-start-2">
              {project.summary}
            </p>
            <div className="col-span-12 md:col-span-6">
              <p className="mb-6 text-lg font-light leading-relaxed">{project.description}</p>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li key={t} className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-xs text-accent">
                    {t}
                  </li>
                ))}
              </ul>
              {project.devices && (
                <div className="mt-6">
                  <span className="label mb-2 block">Objets connectés —</span>
                  <ul className="flex flex-wrap gap-2">
                    {project.devices.map((d) => (
                      <li key={d} className="flex items-center gap-2 border border-comp/40 px-3 py-1 font-mono text-xs text-comp">
                        <DeviceIcon name={d} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="link-underline mt-6 inline-block text-comp">
                  Voir le site ↗
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </li>
);

const Projects = () => {
  const [filter, setFilter] = useState("Tout");
  const [open, setOpen] = useState(PROJECTS[0].title);
  const shown = PROJECTS.filter((p) => filter === "Tout" || p.category === filter);

  return (
    <section id="projets" className="scroll-mt-24 py-24 md:py-40">
      <SectionHead index="01" title="Index des projets" aside={`${PROJECTS.length} entrées — 2024/2026`} />
      <Reveal className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {FILTERS.map((f) => {
          const count = f === "Tout" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`text-sm transition-colors ${filter === f ? "text-paper" : "text-dim hover:text-paper"}`}
            >
              {filter === f && <span className="mr-1 text-accent">●</span>}
              {f} <sup className="font-mono text-[10px]">{count}</sup>
            </button>
          );
        })}
      </Reveal>
      <ul className="border-t border-line">
        {shown.map((p) => (
          <ProjectRow
            key={p.title}
            project={p}
            number={PROJECTS.indexOf(p) + 1}
            open={open === p.title}
            onToggle={() => setOpen(open === p.title ? null : p.title)}
          />
        ))}
      </ul>
    </section>
  );
};

export default Projects;
