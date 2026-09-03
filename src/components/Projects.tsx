import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const secondary = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="02 / Selected Work"
        title="Projects are where the ideas become systems."
        description="A selection of AI-powered products and full-stack applications, presented with the technologies and workflows behind them."
      />

      <div className="space-y-6">
        {featured.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <FeaturedProject project={project} />
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {secondary.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}