"use client";

import { ArrowDown, Download, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/data/profile";

export default function Hero() {
  const [firstName] = profile.name.split(" ");

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-ink text-paper"
    >
      {/* Subtle structural backdrop instead of a placeholder photo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,243,239,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,239,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,95,54,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-20 pt-32 text-center sm:px-8"
      >
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-paper/60">
          <Sparkles size={13} className="text-accent" />
          {profile.eyebrow}
        </p>

        <h1 className="mt-6 text-[clamp(3.2rem,11vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
          Hi, I&apos;m {firstName}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-paper/70 sm:text-lg">
          {profile.description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="button button-light">
            View My Work
          </a>
          <a href={profile.resume} className="button button-dark-border">
            Download CV <Download size={16} />
          </a>
          <a href="#ai-agent" className="button button-dark-border">
            Try {firstName} AI <Sparkles size={16} />
          </a>
        </div>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-paper/50"
      >
        Scroll to explore <ArrowDown size={14} />
      </a>
    </section>
  );
}
