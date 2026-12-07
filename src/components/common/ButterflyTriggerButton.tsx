import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';

export const ButterflyTriggerButton: React.FC = () => {
  const { isButterflyChatOpen, setIsButterflyChatOpen, theme, language } = useApp();
  const colors = getTheme(theme);

  if (isButterflyChatOpen) return null;

  return (
    <button
      onClick={() => setIsButterflyChatOpen(true)}
      title={language === 'kk' ? 'Көбелек AI көмекшісі' : 'Бабочка AI помощница'}
      className="fixed bottom-20 sm:bottom-7 right-4 sm:right-7 z-40 w-13 h-13 rounded-full shadow-lg border-2 border-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer group animate-bounce duration-1000"
      style={{
        backgroundColor: colors.primary,
        boxShadow: `0 8px 24px -4px ${colors.primary}66`,
      }}
      aria-label="Көбелек AI ашу"
    >
      <span className="text-2xl select-none group-hover:rotate-12 transition-transform">
        🦋
      </span>
      <span
        className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white animate-pulse"
      />
    </button>
  );
};
