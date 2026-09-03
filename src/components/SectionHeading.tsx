type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  /**
   * "default" - dark heading + accent eyebrow, for light section backgrounds.
   * "onDark" - light heading, accent eyebrow keeps its contrast against bg-ink.
   * "onAccent" - light heading + light eyebrow, for the bg-accent section.
   */
  tone?: "default" | "onDark" | "onAccent";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "default",
}: SectionHeadingProps) {
  const eyebrowClass = tone === "onAccent" ? "eyebrow eyebrow-light" : "eyebrow";
  const titleClass =
    tone === "default"
      ? "mt-5 text-4xl font-semibold tracking-[-0.055em] text-ink sm:text-5xl lg:text-6xl"
      : "mt-5 text-4xl font-semibold tracking-[-0.055em] text-paper sm:text-5xl lg:text-6xl";
  const descriptionClass =
    tone === "default"
      ? "mt-5 max-w-2xl text-base leading-7 text-muted"
      : "mt-5 max-w-2xl text-base leading-7 text-paper/70";

  return (
    <div className="mb-12 max-w-3xl">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className={titleClass}>{title}</h2>
      {description ? <p className={descriptionClass}>{description}</p> : null}
    </div>
  );
}