import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className="label-eyebrow mb-4">
          <span className="rec-dot is-static" /> {eyebrow}
        </p>
      ) : null}
      <h2 className="text-5xl md:text-7xl">{title}</h2>
      {subtitle ? <p className="mt-5 text-base text-muted-foreground md:text-lg">{subtitle}</p> : null}
    </Reveal>
  );
}
