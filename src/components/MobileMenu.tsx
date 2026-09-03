"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { profile } from "@/data/profile";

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

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] bg-ink p-6 text-paper md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold tracking-[0.18em]">RK.</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="rounded-full border border-paper/20 p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-paper"
            >
              <X size={20} />
            </button>
          </div>

          <motion.nav
            className="mt-20 flex flex-col gap-5"
            aria-label="Mobile navigation"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.045 } },
            }}
          >
            {links.map(([label, href]) => (
              <motion.a
                key={href}
                href={href}
                onClick={onClose}
                className="w-fit text-3xl font-semibold tracking-[-0.05em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-paper"
                variants={{
                  hidden: { opacity: 0, x: -14 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>

          <div className="absolute bottom-8 left-6 right-6 flex gap-5 border-t border-paper/20 pt-6 text-sm text-paper/70">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}