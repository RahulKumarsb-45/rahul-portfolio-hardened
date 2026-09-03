import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { extracurricular } from "@/data/extracurricular";

export default function Extracurricular() {
  return (
    <section
      id="extra-curricular"
      className="section-shell border-y border-ink/10 bg-[#e7e4df]"
    >
      <SectionHeading
        eyebrow="07 / Beyond the Code"
        title="A space for the work outside the main project list."
        description="Photography, media, and event coverage alongside coursework at IIIT Ranchi."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {extracurricular.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 0.06}
            className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-7"
          >
            <span className="tag">{item.category}</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {item.organization} · {item.year}
            </p>
            <p className="mt-4 leading-7 text-muted">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}