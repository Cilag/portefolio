import { TECHNOLOGIES } from "../constants";

const Marquee = () => {
  const items = [...TECHNOLOGIES, ...TECHNOLOGIES];
  return (
    <div className="relative -mx-4 overflow-hidden border-y border-line py-5 md:-mx-10" aria-label="Technologies utilisées">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center font-display text-4xl md:text-6xl" aria-hidden={i >= TECHNOLOGIES.length}>
            <span className={i % 2 ? "italic text-dim" : ""}>{t}</span>
            <span className={`mx-8 text-2xl ${i % 3 === 2 ? "text-comp" : "text-accent"}`}>✳</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
