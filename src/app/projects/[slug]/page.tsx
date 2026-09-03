import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const title = `${project.title} — ${project.category}`;
  const description = project.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.image,
          alt: `${project.title} project interface`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-12">
        <Link href="/#projects" className="button button-outline">
          <ArrowLeft size={15} />
          Back to projects
        </Link>

        <div className="mt-10">
          <p className="eyebrow">
            {project.number} / {project.category}
          </p>
          <h1 className="mt-5 max-w-5xl text-5xl font-semibold tracking-[-0.07em] sm:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            {project.description}
          </p>
        </div>

        <div className="relative mx-auto mt-12 aspect-[16/8] max-w-7xl overflow-hidden rounded-[2rem] bg-ink">
          <Image
            src={project.image}
            alt={`${project.title} project interface`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_.7fr]">
          <div className="space-y-12">
            <section>
              <p className="eyebrow">Overview</p>
              <p className="mt-4 text-xl leading-9">{project.overview}</p>
            </section>

            <section>
              <p className="eyebrow">Problem</p>
              <p className="mt-4 leading-8 text-muted">{project.problem}</p>
            </section>

            <section>
              <p className="eyebrow">Solution</p>
              <p className="mt-4 leading-8 text-muted">{project.solution}</p>
            </section>

            <section>
              <p className="eyebrow">Features</p>
              <ul className="mt-5 grid gap-3 text-muted">
                {project.features.map((feature) => (
                  <li key={feature}>— {feature}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="h-fit rounded-2xl bg-ink p-7 text-paper">
            <p className="eyebrow-light">Technologies</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span key={technology} className="tag tag-dark">
                  {technology}
                </span>
              ))}
            </div>

            <p className="eyebrow-light mt-10">Architecture</p>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-paper/70">
              {project.architecture.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.github !== "#" ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-light"
                >
                  GitHub <ExternalLink size={14} />
                </a>
              ) : null}

              {project.live !== "#" ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-dark-border"
                >
                  Live Demo <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}