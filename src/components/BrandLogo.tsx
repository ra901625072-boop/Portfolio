interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Geometric red + adaptive-ink brand monogram (`A` silhouette).
 * Matches the official dark-mode favicon mark on a transparent background so
 * it stays razor-sharp on both light and dark liquid-glass surfaces.
 */
export function BrandLogo({ className, size = 24 }: BrandLogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={Math.round(size * 0.84)}
      viewBox="0 0 100 84"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Lower-left red wedge */}
      <polygon
        className="brand-facet brand-facet-red-1"
        points="10,76 26,76 35,60 27,46"
        fill="#dc2626"
      />
      {/* Upper-left red diamond */}
      <polygon
        className="brand-facet brand-facet-red-2"
        points="37,29 44,41 37,53 30,41"
        fill="#dc2626"
      />
      {/* Inner adaptive-ink diagonal bar */}
      <polygon
        className="brand-facet brand-facet-ink-1"
        points="47,47 40,59 50,76 64,76"
        fill="currentColor"
      />
      {/* Tall right adaptive-ink pillar */}
      <polygon
        className="brand-facet brand-facet-ink-2"
        points="50,8 90,76 74,76 42,22"
        fill="currentColor"
      />
    </svg>
  );
}
