import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-ink">{profile.name}</p>
          <p className="mt-1">Backend AI Engineer · Full-Stack Developer</p>
        </div>

        <div className="flex flex-wrap gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1"
          >
            GitHub <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1"
          >
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1"
          >
            Email <ArrowUpRight size={13} />
          </a>
        </div>

        <p>© {new Date().getFullYear()} Rahul Kumar</p>
      </div>
    </footer>
  );
}