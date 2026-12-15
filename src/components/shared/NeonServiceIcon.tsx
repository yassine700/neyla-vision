import type { Service } from "../../data/site";

type Tube = { d: string; color: "red" | "white"; flicker?: boolean };

const tubes: Record<Service["icon"], Tube[]> = {
  video: [
    {
      d: "M14 22H56Q62 22 62 28V56Q62 62 56 62H14Q8 62 8 56V28Q8 22 14 22",
      color: "red",
      flicker: true,
    },
    { d: "M70 42L92 26V58ZM28 33V51L43 42Z", color: "white" },
  ],
  camera: [
    {
      d: "M12 26H28L35 14H61L68 26H84Q90 26 90 32V62Q90 68 84 68H12Q6 68 6 62V32Q6 26 12 26",
      color: "red",
    },
    { d: "M48 31A15 15 0 1 1 47.9 31M48 40A6 6 0 0 1 54 46", color: "white", flicker: true },
  ],
  megaphone: [
    { d: "M8 32H28L62 14V66L28 50H8ZM18 58L23 72H32L28 58", color: "white" },
    { d: "M72 30Q79 40 72 50M82 20Q96 40 82 60", color: "red", flicker: true },
  ],
  newspaper: [
    {
      d: "M10 12H72V70H18Q10 70 10 62ZM80 28H90V62Q90 70 82 70M47 39H61M47 48H61M47 57H56",
      color: "white",
    },
    { d: "M21 25H61M21 38H37V56H21Z", color: "red", flicker: true },
  ],
  sparkles: [
    { d: "M42 14Q46 38 70 42Q46 46 42 70Q38 46 14 42Q38 38 42 14Z", color: "red", flicker: true },
    { d: "M80 12V28M72 20H88M80 58V70M74 64H86", color: "white" },
  ],
};

/** Icône de service façon enseigne néon : halo flou, tube coloré, cœur lumineux. */
export function NeonServiceIcon({ icon }: { icon: Service["icon"] }) {
  return (
    <svg
      viewBox="0 0 100 84"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="-ml-2 h-20 w-auto self-start overflow-visible transition-transform duration-300 group-hover:scale-105"
    >
      {tubes[icon].map((tube) => (
        <g
          key={tube.d}
          className={`neon-tube neon-tube-${tube.color}${tube.flicker ? " neon-flicker" : ""}`}
        >
          <path className="neon-glow" d={tube.d} />
          <path className="neon-glass" d={tube.d} />
          <path className="neon-core" d={tube.d} />
        </g>
      ))}
    </svg>
  );
}
