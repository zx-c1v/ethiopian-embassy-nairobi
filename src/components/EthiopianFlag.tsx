import React from 'react';

interface EthiopianFlagProps {
  className?: string;
  label?: string;
}

/**
 * Accurate vector representation of the Flag of the Federal Democratic Republic of Ethiopia (3:2 ratio):
 * Horizontal tricolor of green (#078930), yellow (#FCDD09), and red (#DA121A),
 * charged at the center with a light blue disc (#0F47AF) bearing the golden pentagram and five rays.
 */
export const EthiopianFlag: React.FC<EthiopianFlagProps> = ({
  className = 'w-9 h-6',
  label = 'Flag of the Federal Democratic Republic of Ethiopia',
}) => {
  return (
    <svg
      viewBox="0 0 90 60"
      className={`${className} shrink-0 border border-stone-300/80`}
      role="img"
      aria-label={label}
    >
      <rect width="90" height="20" y="0" fill="#078930" />
      <rect width="90" height="20" y="20" fill="#FCDD09" />
      <rect width="90" height="20" y="40" fill="#DA121A" />
      <circle cx="45" cy="30" r="14" fill="#0F47AF" />
      <g transform="translate(45 30)" fill="none" stroke="#FCDD09" strokeWidth="1.25" strokeLinejoin="miter">
        {/* Five radiating rays between pentagram arms */}
        <line x1="0" y1="0" x2="0" y2="-11" />
        <line x1="0" y1="0" x2="10.46" y2="-3.4" />
        <line x1="0" y1="0" x2="6.47" y2="8.9" />
        <line x1="0" y1="0" x2="-6.47" y2="8.9" />
        <line x1="0" y1="0" x2="-10.46" y2="-3.4" />
        {/* Interlaced golden pentagram */}
        <polygon
          points="0,-10.2 3.0, -3.1 9.7,-3.1 4.2,1.4 6.0,8.3 0,4.1 -6.0,8.3 -4.2,1.4 -9.7,-3.1 -3.0,-3.1"
          fill="none"
          stroke="#FCDD09"
          strokeWidth="1.35"
        />
        <polygon
          points="0,-10.2 6.0,8.3 -9.7,-3.1 9.7,-3.1 -6.0,8.3"
          fill="none"
          stroke="#FCDD09"
          strokeWidth="1.1"
        />
      </g>
    </svg>
  );
};
