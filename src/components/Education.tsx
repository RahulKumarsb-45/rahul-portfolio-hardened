import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="section-shell bg-ink text-paper">
      <SectionHeading
        eyebrow="05 / Education"
        title="A foundation in computer science."
        tone="onDark"
      />

      <Reveal className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-paper/50">
            {education.period}
          </p>
          <h3 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.06em] sm:text-6xl">
            {education.institution}
          </h3>
          <p className="mt-5 text-xl text-paper/70">
            {education.degree} in {education.field}
          </p>
        </div>

        <div className="border-t border-paper/20 pt-4 md:min-w-44">
          <p className="text-xs uppercase tracking-[0.18em] text-paper/50">CGPA</p>
          <p className="mt-2 text-3xl font-semibold">{education.cgpa}</p>
        </div>
      </Reveal>
    </section>
  );
}