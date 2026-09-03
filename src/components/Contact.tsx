import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section-shell bg-accent text-paper">
      <SectionHeading
        eyebrow="10 / Contact"
        title="Let's build something useful."
        description="For AI, backend, full-stack, and interesting technical collaborations."
        tone="onAccent"
      />

      <Reveal className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <a
          href={`mailto:${profile.email}`}
          className="break-all text-[clamp(2rem,6vw,6rem)] font-semibold tracking-[-0.07em] transition hover:opacity-75"
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="button button-light"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="button button-light"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="button button-dark-border">
            <Mail size={16} /> Email <ArrowUpRight size={14} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
