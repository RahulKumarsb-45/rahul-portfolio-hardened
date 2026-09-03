"use client";

import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import MobileMenu from "./MobileMenu";

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Certificates", "#certificates"],
  ["Extra-Curricular", "#extra-curricular"],
  ["AI Agent", "#ai-agent"],
  ["Future Work", "#future-work"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="text-sm font-bold tracking-[-0.03em]">
            Rahul Kumar<span className="text-accent">.</span>
          </a>

          <nav
            className="hidden items-center gap-4 xl:flex"
            aria-label="Primary navigation"
          >
            {links.map(([label, href]) => (
              <a key={href} href={href} className="nav-link">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="#ai-agent" className="button button-outline">
              <Sparkles size={14} /> Try Rahul AI
            </a>
            <a href={profile.resume} className="button button-dark">
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
            className="rounded-full border border-ink/15 p-3 xl:hidden"
          >
            <Menu size={19} />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}