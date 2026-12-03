import aboutImg from "../assets/about.jpg";
import { ABOUT_TEXT, FACTS } from "../constants";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const About = () => (
  <section id="apropos" className="scroll-mt-24 py-24 md:py-40">
    <SectionHead index="02" title="À propos" aside="Un peu plus sur moi" />
    <div className="grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-4">
        <img src={aboutImg} alt="" className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0" />
      </Reveal>
      <div className="md:col-span-7 md:col-start-6">
        {ABOUT_TEXT.map((para, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <p className={`mb-8 font-light leading-snug ${i === 0 ? "font-display text-3xl md:text-5xl" : "text-xl text-dim"}`}>
              {para}
            </p>
          </Reveal>
        ))}
        <Reveal as="dl" className="mt-12 grid grid-cols-2 border-t border-line">
          {FACTS.map((f) => (
            <div key={f.label} className="border-b border-line py-4 pr-4">
              <dt className="label mb-1">{f.label} —</dt>
              <dd className="text-lg">{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
