import { clsx } from "@/lib/clsx";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  gold?: boolean;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  center,
  gold,
  className,
}: Props) {
  return (
    <div
      className={clsx(
        "max-w-[660px]",
        center && "mx-auto text-center",
        className
      )}
    >
      <span className={clsx("eyebrow mb-[18px]", gold && "eyebrow-gold")}>{eyebrow}</span>
      <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06]">{title}</h2>
      {lead ? (
        <p className="mt-4 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-ink-soft">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
