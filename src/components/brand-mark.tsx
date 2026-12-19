type BrandMarkProps = {
  className?: string;
  light?: boolean;
};

export function BrandMark({ className, light = false }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      style={
        {
          "--leaf": light ? "#3FA597" : "#1B6F68",
          "--stem": light ? "#F6F1E9" : "#0F2E33",
        } as React.CSSProperties
      }
      viewBox="0 0 400 400"
    >
      <ellipse
        cx="135"
        cy="190"
        rx="65"
        ry="140"
        transform="rotate(-20 135 190)"
        fill="var(--leaf)"
      />
      <ellipse
        cx="262"
        cy="190"
        rx="68"
        ry="140"
        transform="rotate(22 262 190)"
        fill="#D9822B"
        fillOpacity=".85"
      />
      <rect x="195" y="80" width="10" height="276" fill="var(--stem)" />
    </svg>
  );
}
