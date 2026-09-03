"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/data/experience";

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="experience" className="section-shell">
      <SectionHeading
        eyebrow="04 / Experience"
        title="Internships"
        description="Engineering in real contexts."
      />

      <div className="border-t border-ink/15">
        {experience.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <Reveal
              key={`${item.company}-${item.period}`}
              delay={index * 0.06}
              className="border-b border-ink/15 py-6"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 text-left"
              >
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                    {item.role} <span className="text-muted">—</span>{" "}
                    <span className="text-accent">{item.company}</span>
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                    {item.location} | {item.period}
                  </p>
                </div>
                <ChevronDown
                  size={20}
                  className={`mt-1 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen ? (
                <ul className="mt-5 grid gap-3 text-muted">
                  {item.details.map((line) => (
                    <li key={line} className="leading-7">
                      — {line}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
