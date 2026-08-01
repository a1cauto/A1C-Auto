import React from 'react';

interface A1CLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'mono';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showTagline?: boolean;
}

export const A1CLogo: React.FC<A1CLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showTagline = false,
}) => {
  // Dimensions scaling
  const heightMap = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16',
    xl: 'h-24',
    '2xl': 'h-32 sm:h-40',
  };

  const primaryColor = variant === 'dark' ? '#000000' : '#FFFFFF';
  const secondaryColor = variant === 'dark' ? '#18181B' : '#E4E4E7';

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <div className={`flex items-center gap-2 ${heightMap[size]}`}>
        <svg
          viewBox="0 0 460 260"
          className="h-full w-auto filter drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill={primaryColor}>
            {/* Slanted "A" with inner triangle cutout */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 20 200 L 80 200 L 130 165 L 185 165 L 170 200 L 210 200 L 254 95 L 169 95 Z M 165 140 L 195 140 L 207 110 Z"
            />
            
            {/* Slanted "1" with iconic top beak over A and long downward dagger tip */}
            <path
              d="M 345 20 L 270 200 L 204 250 L 275 80 L 210 80 Z"
            />

            {/* Slanted block "C" */}
            <path
              d="M 290 200 L 390 200 L 405 165 L 350 165 L 370 115 L 425 115 L 440 80 L 340 80 Z"
            />

            {/* Subtext "AUTO" positioned beautifully under C next to dagger tip */}
            <text
              x="270"
              y="245"
              fill={secondaryColor}
              fontSize="40"
              fontWeight="900"
              fontFamily="'Anton', 'Impact', sans-serif"
              fontStyle="italic"
              letterSpacing="6"
            >
              AUTO
            </text>
          </g>
        </svg>
      </div>
      {showTagline && (
        <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-zinc-400 mt-2 font-mono">
          Granbury, TX • Mobile Repair & Detailing
        </span>
      )}
    </div>
  );
};
