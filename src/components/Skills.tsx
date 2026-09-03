import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-shell border-y border-ink/10 bg-[#e7e4df]">
      <SectionHeading
        eyebrow="03 / Skills & Technologies"
        title="The toolkit behind the work."
        description="A broad engineering toolkit across application development, backend systems, databases, AI integrations, and deployment."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={index * 0.05}
            className="rounded-2xl border border-ink/10 bg-paper p-6"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
              {group.title}
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {group.skills.map((skill) => (
                <li key={skill} className="text-sm leading-6 text-muted">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}