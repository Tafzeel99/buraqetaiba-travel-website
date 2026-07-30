"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "@/components/Icons";
import { clsx } from "@/lib/clsx";

type QA = { q: string; a: string };

export default function Accordion({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={clsx(
              "overflow-hidden rounded-xl border bg-white transition-shadow duration-300",
              isOpen ? "border-primary-500/25 shadow-md2" : "border-ink/10 shadow-sm"
            )}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[1rem] font-semibold text-ink"
            >
              {item.q}
              <span
                className={clsx(
                  "grid h-8 w-8 flex-none place-items-center rounded-full transition-all duration-300",
                  isOpen ? "rotate-180 text-white" : "bg-surface text-primary-500"
                )}
                style={isOpen ? { background: "linear-gradient(135deg,#0E69B2,#1F2A86)" } : undefined}
              >
                <ChevronDown className="h-[17px] w-[17px]" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-ink-soft">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
