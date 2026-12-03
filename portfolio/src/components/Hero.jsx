import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT, IDENTITY } from "../constants";
import profilePic from "../assets/guillaumeProfile.jpg";

const Line = ({ children, delay, className = "" }) => {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
};

const Hero = () => (
  <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end pb-10 pt-32">
    <div aria-hidden className="pointer-events-none absolute -right-[20vw] top-[10vh] -z-10 h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(180,151,240,0.18),rgba(107,79,168,0.06)_45%,transparent_70%)] md:h-[50vw] md:w-[50vw]" />
    <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2">
      <span className="label flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-comp" />
        {IDENTITY.status} — disponible
      </span>
      <span className="label">({IDENTITY.role})</span>
    </div>

    <h1 className="font-display text-[25vw] leading-[0.82] tracking-[-0.02em] md:text-[21vw]">
      <Line delay={0.1}>Guillaume</Line>
      <Line delay={0.25} className="pl-[8vw] italic bg-gradient-to-r from-dim via-dim to-accent bg-clip-text pb-[0.08em] text-transparent">
        Ozoux<span className="text-accent">.</span>
      </Line>
    </h1>

    <div className="mt-12 grid gap-10 border-t border-line pt-8 md:grid-cols-12">
      <motion.img
        src={profilePic}
        alt="Portrait de Guillaume Ozoux"
        className="hidden aspect-[4/5] w-full object-cover grayscale md:col-span-2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
      />
      <motion.p
        className="max-w-2xl text-xl font-light leading-snug md:col-span-6 md:col-start-4 md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {HERO_CONTENT}
      </motion.p>
      <div className="flex flex-col justify-end gap-2 md:col-span-3 md:col-start-10 md:items-end">
        <a href="#projets" className="link-underline text-lg">→ Voir les projets</a>
        <a href="#contact" className="link-underline text-lg">→ Me contacter</a>
      </div>
    </div>
  </section>
);

export default Hero;
