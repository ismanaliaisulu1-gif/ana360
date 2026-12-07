import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';

export const FloatingButterflies: React.FC = () => {
  const { butterfliesEnabled, theme } = useApp();
  const colors = getTheme(theme);

  if (!butterfliesEnabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-20 select-none motion-reduce:hidden"
      aria-hidden="true"
    >
      {/* 1. Top Left Gentle Butterfly */}
      <div className="absolute top-20 left-2 sm:left-6 animate-butterfly-float-1 opacity-70 hover:opacity-100 transition-opacity">
        <svg width="42" height="36" viewBox="0 0 50 42" fill="none" className="filter drop-shadow-xs">
          <path
            d="M24 22 C14 8 4 10 2 18 C0 26 12 30 23 23 Z"
            fill={colors.decor}
            className="origin-right animate-wing-flap-left"
          />
          <path
            d="M23 24 C14 28 6 36 12 40 C18 43 23 32 24 25 Z"
            fill={colors.primary}
            className="origin-right animate-wing-flap-left"
            opacity="0.85"
          />
          <path
            d="M26 22 C36 8 46 10 48 18 C50 26 38 30 27 23 Z"
            fill={colors.decor}
            className="origin-left animate-wing-flap-right"
          />
          <path
            d="M27 24 C36 28 44 36 38 40 C32 43 27 32 26 25 Z"
            fill={colors.primary}
            className="origin-left animate-wing-flap-right"
            opacity="0.85"
          />
          <ellipse cx="25" cy="23" rx="2" ry="7" fill={colors.text} />
          <path d="M24 16 Q20 10 18 11 M26 16 Q30 10 32 11" stroke={colors.text} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* 2. Top Right Delicate Butterfly */}
      <div className="absolute top-36 right-2 sm:right-8 animate-butterfly-float-2 opacity-65 hover:opacity-100 transition-opacity">
        <svg width="36" height="30" viewBox="0 0 50 42" fill="none" className="filter drop-shadow-xs">
          <path
            d="M24 22 C14 8 4 10 2 18 C0 26 12 30 23 23 Z"
            fill={colors.primary}
            className="origin-right animate-wing-flap-left"
            opacity="0.8"
          />
          <path
            d="M23 24 C14 28 6 36 12 40 C18 43 23 32 24 25 Z"
            fill={colors.decor}
            className="origin-right animate-wing-flap-left"
          />
          <path
            d="M26 22 C36 8 46 10 48 18 C50 26 38 30 27 23 Z"
            fill={colors.primary}
            className="origin-left animate-wing-flap-right"
            opacity="0.8"
          />
          <path
            d="M27 24 C36 28 44 36 38 40 C32 43 27 32 26 25 Z"
            fill={colors.decor}
            className="origin-left animate-wing-flap-right"
          />
          <ellipse cx="25" cy="23" rx="1.8" ry="6" fill={colors.text} />
          <path d="M24 16 Q21 11 19 12 M26 16 Q29 11 31 12" stroke={colors.text} strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>

      {/* 3. Bottom Right Soft Butterfly */}
      <div className="absolute bottom-28 left-4 sm:left-10 animate-butterfly-float-3 opacity-60 hover:opacity-100 transition-opacity hidden lg:block">
        <svg width="32" height="26" viewBox="0 0 50 42" fill="none" className="filter drop-shadow-xs">
          <path
            d="M24 22 C14 8 4 10 2 18 C0 26 12 30 23 23 Z"
            fill={colors.decor}
            className="origin-right animate-wing-flap-left"
          />
          <path
            d="M23 24 C14 28 6 36 12 40 C18 43 23 32 24 25 Z"
            fill={colors.primary}
            className="origin-right animate-wing-flap-left"
            opacity="0.75"
          />
          <path
            d="M26 22 C36 8 46 10 48 18 C50 26 38 30 27 23 Z"
            fill={colors.decor}
            className="origin-left animate-wing-flap-right"
          />
          <path
            d="M27 24 C36 28 44 36 38 40 C32 43 27 32 26 25 Z"
            fill={colors.primary}
            className="origin-left animate-wing-flap-right"
            opacity="0.75"
          />
          <ellipse cx="25" cy="23" rx="1.5" ry="5.5" fill={colors.text} />
        </svg>
      </div>
    </div>
  );
};
