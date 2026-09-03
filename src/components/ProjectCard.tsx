"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import ProjectLightbox from "./ProjectLightbox";

export default function ProjectCard({ project }: { project: Project }) {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <>
      <article className="group overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <button
          type="button"
          onClick={() => setPreview(project.image)}
          className="relative block aspect-[16/10] w-full overflow-hidden text-left"
          aria-label={`Preview ${project.title} image`}
        >
          <Image
            src={project.image}
            alt={`${project.title} project interface`}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-bold tracking-[0.2em] text-accent">
              {project.number}
            </span>
            <span className="text-right text-[10px] uppercase tracking-[0.18em] text-muted">
              {project.category}
            </span>
          </div>

          <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em]">
            {project.title}
          </h3>
          <p className="mt-4 leading-7 text-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((technology) => (
              <span key={technology} className="tag">
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/projects/${project.slug}`} className="button button-dark">
              View Project <ArrowUpRight size={15} />
            </Link>

            {project.github !== "#" ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                GitHub <ExternalLink size={14} />
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <ProjectLightbox
        image={preview}
        alt={`${project.title} project preview`}
        onClose={() => setPreview(null)}
      />
    </>
  );
}
