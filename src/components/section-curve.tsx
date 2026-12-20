type SectionCurveProps = {
  /**
   * "top": sits just above its (relative) parent and overlaps the end of the
   * previous section — colour it with the parent section's own colour.
   * "bottom": sits inside the bottom of its parent — colour it with the next
   * section's colour.
   */
  position?: "top" | "bottom";
  variant?: "wave" | "arc";
  /** Text colour class used as the fill, e.g. "text-sand". */
  className?: string;
};

const paths = {
  wave: "M0 46C240 82 480 82 720 46S1200 10 1440 46V80H0Z",
  arc: "M0 80C320 8 1120 8 1440 80Z",
};

/** A soft curved edge between two full-width sections. */
export function SectionCurve({
  position = "bottom",
  variant = "wave",
  className = "",
}: SectionCurveProps) {
  const placement =
    position === "top" ? "bottom-[calc(100%-1px)]" : "-bottom-px";

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 z-10 h-8 w-full sm:h-12 lg:h-16 ${placement} ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1440 80"
    >
      <path d={paths[variant]} fill="currentColor" />
    </svg>
  );
}
