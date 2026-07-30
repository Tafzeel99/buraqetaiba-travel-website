"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { ChevronDown } from "@/components/Icons";
import { clsx } from "@/lib/clsx";

type QA = { q: string; a: string };

export default function Faq({
  items,
  eyebrow = "Questions & Answers",
  title,
}: {
  items: QA[];
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  const [open, setOpen] = useState(0);

  const defaultTitle = (
    <>
      Everything you{" "}
      <span
        style={{
          background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        need to know
      </span>
    </>
  );

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeader center eyebrow={eyebrow} title={title || defaultTitle} />

        <div className="mx-auto mt-12 flex max-w-[820px] flex-col gap-3.5">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={clsx(
                  "overflow-hidden rounded border bg-white transition-shadow duration-300",
                  isOpen ? "border-primary-500/25 shadow-md2" : "border-ink/10"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-[22px] text-left font-display text-[1.06rem] font-semibold text-ink"
                  aria-expanded={isOpen}
                >
                  {item.q}
                  <span
                    className={clsx(
                      "grid h-[34px] w-[34px] flex-none place-items-center rounded-full transition-all duration-300",
                      isOpen ? "rotate-180 text-white" : "bg-surface text-primary-500"
                    )}
                  >
                    <ChevronDown className="h-[18px] w-[18px]" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[0.98rem] leading-relaxed text-ink-soft">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
