import Reveal from "./Reveal";

const SectionHead = ({ index, title, aside }) => (
  <Reveal className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-4 md:mb-16">
    <h2 className="font-display text-5xl leading-none md:text-7xl">
      <span className="label mr-3 align-top !text-accent">({index})</span>
      {title}
    </h2>
    {aside && <span className="label hidden md:block">{aside}</span>}
  </Reveal>
);

export default SectionHead;
