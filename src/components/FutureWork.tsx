import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { futureWork } from "@/data/futureWork";

const statusLabel: Record<string, string> = {
  planned: "Planned",
  "in-progress": "In Progress",
  exploring: "Exploring",
};

export default function FutureWork() {
  return (
    <section id="future-work" className="section-shell">
      <SectionHeading
        eyebrow="09 / Future Work"
        title="What I'm building toward next."
        description="A rough roadmap of what I'm exploring and working on beyond current projects."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {futureWork.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 0.06}
            className="rounded-2xl border border-ink/10 p-6"
          >
            <span className="tag">{statusLabel[item.status]}</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
              {item.title}
            </h3>
            <p className="mt-3 leading-7 text-muted">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
