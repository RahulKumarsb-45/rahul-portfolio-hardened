import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const siteUrl = "https://rahul-portfolio-flax.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectPages,
  ];
}
