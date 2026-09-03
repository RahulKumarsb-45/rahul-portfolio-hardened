"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export default function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="group grid overflow-hidden rounded-[1.75rem] bg-ink text-paper lg:grid-cols-[1.1fr_.9fr]">
      <div className="relative min-h-[330px] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} project interface`}
          fill
          priority
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>

      <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-bold tracking-[0.2em] text-accent">
              {project.number}
            </span>
            <span className="text-right text-[10px] uppercase tracking-[0.18em] text-paper/50">
              {project.category}
            </span>
          </div>

          <h3 className="mt-14 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-5 max-w-lg leading-7 text-paper/65">
            {project.description}
          </p>
          {project.result ? (
            <p className="mt-6 text-sm text-paper/85">{project.result}</p>
          ) : null}
        </div>

        <div className="mt-10">
          <div className="mb-7 flex flex-wrap gap-2">
            {project.technologies.slice(0, 6).map((technology) => (
              <span key={technology} className="tag tag-dark">
                {technology}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href={`/projects/${project.slug}`} className="button button-light">
              View Case Study <ArrowUpRight size={15} />
            </Link>

            {project.github !== "#" ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="button button-dark-border"
              >
                GitHub <ExternalLink size={14} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}