import React, { useId } from 'react';

interface VxcodersLogoProps {
  variant?: 'full' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VxcodersLogo: React.FC<VxcodersLogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
}) => {
  const gradientId = useId();
  const accentId = useId();

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="52%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id={accentId} x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>

        {/* Subtle geometric code-bracket facets framing the V-X merge */}
        <path
          d="M11 15L5.5 24L11 33"
          stroke={`url(#${accentId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <path
          d="M37 15L42.5 24L37 33"
          stroke={`url(#${accentId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />

        {/* Primary geometric V merged with X diagonal */}
        <path
          d="M13.5 11.5L23.2 36.5L32.8 11.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Intersecting X counter-stroke creating the unified VX emblem */}
        <path
          d="M20.5 24L34.5 36.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 24L34.5 11.5"
          stroke={`url(#${accentId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>

      {variant === 'full' && (
        <span
          className={`font-display font-bold tracking-tight ${textSizes[size]} text-slate-900 dark:text-slate-50 whitespace-nowrap`}
        >
          Vx<span className="bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">coders</span>
        </span>
      )}
    </span>
  );
};
