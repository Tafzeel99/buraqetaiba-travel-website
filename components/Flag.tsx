// Renders a real flag image (via flag-icons) from a flag emoji or ISO code.
// Flag emojis are pairs of regional-indicator symbols that map directly to
// ISO 3166-1 alpha-2 codes, so we can derive the code without a manual map.

export function isoFromFlag(flag?: string): string | null {
  if (!flag) return null;
  const cps = Array.from(flag).map((c) => c.codePointAt(0) ?? 0);
  if (cps.length < 2) return null;
  const base = 0x1f1e6; // regional indicator 'A'
  const a = cps[0] - base;
  const b = cps[1] - base;
  if (a < 0 || a > 25 || b < 0 || b > 25) return null;
  return String.fromCharCode(97 + a) + String.fromCharCode(97 + b);
}

export default function Flag({
  flag,
  className,
  rounded = true,
}: {
  flag?: string;
  className?: string;
  rounded?: boolean;
}) {
  const code = isoFromFlag(flag);
  if (!code) {
    // graceful fallback to the emoji if it isn't a valid flag
    return <span className={className}>{flag}</span>;
  }
  return (
    <span
      className={`fi fi-${code} ${rounded ? "rounded-[3px]" : ""} ${className ?? ""}`}
      style={{ backgroundSize: "cover", backgroundPosition: "center" }}
      role="img"
      aria-label={`${code.toUpperCase()} flag`}
    />
  );
}
