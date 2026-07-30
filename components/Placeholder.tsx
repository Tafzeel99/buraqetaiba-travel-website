import { clsx } from "@/lib/clsx";

type Props = {
  label?: string;
  className?: string;
  /** dark = navy gradient (for hero/overlay), light = soft blue (for cards) */
  tone?: "dark" | "light";
};

/**
 * Tasteful image placeholder. Looks premium out of the box; swap for
 * <Image> from next/image once you have real photography.
 */
export default function Placeholder({ label, className, tone = "light" }: Props) {
  return (
    <div
      className={clsx(
        "relative h-full w-full overflow-hidden",
        tone === "dark"
          ? "bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950"
          : "bg-gradient-to-br from-surface-2 via-surface to-white",
        className
      )}
    >
      {/* diagonal stripe texture */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            tone === "dark"
              ? "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 16px)"
              : "repeating-linear-gradient(45deg, rgba(14,105,178,0.08) 0 2px, transparent 2px 16px)",
        }}
      />
      {/* soft glow */}
      <div
        className={clsx(
          "absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl",
          tone === "dark" ? "bg-primary-500/30" : "bg-sky-400/20"
        )}
      />
      {label ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className={clsx(
              "h-7 w-7",
              tone === "dark" ? "text-white/40" : "text-primary-500/40"
            )}
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span
            className={clsx(
              "font-mono text-[11px] tracking-wide",
              tone === "dark" ? "text-white/45" : "text-ink-faint"
            )}
          >
            {label}
          </span>
        </div>
      ) : null}
    </div>
  );
}
