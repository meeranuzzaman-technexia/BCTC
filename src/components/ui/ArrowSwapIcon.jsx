import { ArrowUpRight } from "lucide-react";

/** Shared arrow-in-circle treatment used by the site's primary action links and buttons. */
export default function ArrowSwapIcon({ size = 40, className = "" }) {
  const dimensions = typeof size === "number" ? { width: size, height: size } : undefined;
  const sizeClass = typeof size === "string" ? size : "";
  return (
    <span className={`arrow-swap-icon ${sizeClass} ${className}`} style={dimensions} aria-hidden="true">
      <ArrowUpRight className="arrow-swap-first" strokeWidth={1.8} />
      <ArrowUpRight className="arrow-swap-second" strokeWidth={1.8} />
    </span>
  );
}
