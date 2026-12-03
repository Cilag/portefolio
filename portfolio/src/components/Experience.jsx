import { EXPERIENCES } from "../constants";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const Experience = () => (
  <section id="parcours" className="scroll-mt-24 py-24 md:py-40">
    <SectionHead index="03" title="Parcours" aside="Expériences" />
    <ul>
      {EXPERIENCES.map((e) => (
        <Reveal as="li" key={e.role} className="grid grid-cols-12 gap-x-4 gap-y-4 border-b border-line py-8">
          <span className="label col-span-12 md:col-span-2">{e.year} —</span>
          <div className="col-span-12 md:col-span-4">
            <h3 className="font-display text-3xl leading-tight md:text-4xl">{e.role}</h3>
            <p className="mt-1 italic text-dim">{e.company}</p>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="mb-4 font-light leading-relaxed">{e.description}</p>
            <ul className="flex flex-wrap gap-2">
              {e.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-dim">{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </ul>
  </section>
);

export default Experience;
