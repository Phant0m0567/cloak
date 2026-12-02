export function DistrictCrest({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 110"
      className={className}
      role="img"
      aria-label="Cedar Grove Area School District crest"
    >
      {/* Shield */}
      <path
        d="M8 8 H92 V64 C92 88 72 100 50 106 C28 100 8 88 8 64 Z"
        fill="#1b3a2a"
        stroke="#c9a227"
        strokeWidth="5"
      />
      {/* Cedar tree silhouette */}
      <g fill="#c9a227">
        <path d="M50 22 L38 44 L44 44 L33 63 L46 63 L46 72 L54 72 L54 63 L67 63 L56 44 L62 44 Z" />
        <rect x="46" y="72" width="8" height="6" rx="1" />
      </g>
      {/* Banner text */}
      <text
        x="50"
        y="90"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#f3ede0"
        fontFamily="Georgia, serif"
        letterSpacing="1"
      >
        CGASD
      </text>
      <text
        x="50"
        y="98"
        textAnchor="middle"
        fontSize="7"
        fill="#c9a227"
        fontFamily="Georgia, serif"
        letterSpacing="1"
      >
        EST. 1956
      </text>
    </svg>
  );
}
