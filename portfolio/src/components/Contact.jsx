import { CONTACT, IDENTITY } from "../constants";
import Reveal from "./Reveal";

const Contact = () => (
  <footer id="contact" className="scroll-mt-24 pt-24 md:pt-40">
    <Reveal>
      <span className="label">(05) Contact —</span>
      <p className="mt-6 max-w-3xl text-xl font-light text-dim">
        Un CDI, un CDD, un projet ou une question sur le homelab ? Écrivez-moi.
      </p>
    </Reveal>
    <Reveal delay={0.1}>
      <a
        href={`mailto:${CONTACT.email}`}
        className="group mt-8 block break-words font-display text-[11vw] leading-[0.9] md:text-[8vw]"
      >
        <span className="italic text-dim transition-colors duration-500 group-hover:text-paper">Écrivons</span>
        -nous <span className="inline-block text-accent transition duration-500 group-hover:text-comp group-hover:-translate-y-2 group-hover:translate-x-2">↗</span>
      </a>
    </Reveal>
    <div className="mt-16 grid grid-cols-2 gap-6 border-t border-line py-8 text-sm md:grid-cols-4">
      <div>
        <span className="label mb-2 block">E-mail —</span>
        <a href={`mailto:${CONTACT.email}`} className="link-underline break-all">{CONTACT.email}</a>
      </div>
      <div>
        <span className="label mb-2 block">Lieu —</span>
        {CONTACT.address}
      </div>
      <div>
        <span className="label mb-2 block">Ailleurs —</span>
        <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="link-underline">GitHub ↗</a>
      </div>
      <div className="md:text-right">
        <a href="#top" className="link-underline">↑ Haut de page</a>
      </div>
    </div>
    <div className="flex flex-wrap justify-between gap-2 pb-6 label">
      <span>© {new Date().getFullYear()} {IDENTITY.name}</span>
      <span>Conçu et codé à Bordeaux</span>
    </div>
  </footer>
);

export default Contact;
