import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="01 / About"
        title="Building at the intersection of AI and software engineering."
        description="A practical approach to building useful products: understand the system, make the architecture clear, and keep the experience focused."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_.8fr]">
        <Reveal>
          <p className="max-w-2xl text-2xl leading-9 tracking-[-0.035em] text-ink sm:text-3xl">
            {profile.name} is a Backend AI Engineer and Full-Stack Developer focused on AI-powered applications, backend systems, APIs, and practical product engineering.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-8">
          <div className="editorial-line">
            <span>Currently</span>
            <p>
              Working across backend engineering, AI integrations, and full-stack application development.
            </p>
          </div>

          <div className="editorial-line">
            <span>Education</span>
            <p>
              {education.degree} in {education.field} at {education.institution}.
            </p>
          </div>

          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold">
            Start a conversation <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          ["Focus", "AI products"],
          ["Strength", "Backend systems"],
          ["Direction", "Useful software"],
        ].map(([label, value], index) => (
          <Reveal
            key={label}
            delay={index * 0.08}
            className="border-t border-ink/20 pt-4"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{label}</p>
            <p className="mt-3 text-xl font-medium">{value}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}