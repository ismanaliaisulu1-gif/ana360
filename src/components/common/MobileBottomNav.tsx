import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import {
  Heart,
  Calendar,
  SunMedium,
  MessageCircleHeart,
  UserCheck,
} from 'lucide-react';
import { PregnantTab } from '../../types';

export const MobileBottomNav: React.FC = () => {
  const { activePregnantTab, setActivePregnantTab, theme, language } = useApp();
  const colors = getTheme(theme);

  const items: { id: PregnantTab; labelKk: string; labelRu: string; icon: React.ReactNode }[] = [
    {
      id: 'overview',
      labelKk: 'Басты',
      labelRu: 'Главная',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      id: 'calendar',
      labelKk: 'Күнтізбе',
      labelRu: 'Календарь',
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: 'routine',
      labelKk: 'Менің күнім',
      labelRu: 'Мой день',
      icon: <SunMedium className="w-5 h-5" />,
    },
    {
      id: 'community',
      labelKk: 'Қауымдастық',
      labelRu: 'Клуб',
      icon: <MessageCircleHeart className="w-5 h-5" />,
    },
    {
      id: 'privacy',
      labelKk: 'Профиль',
      labelRu: 'Профиль',
      icon: <UserCheck className="w-5 h-5" />,
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t shadow-lg px-2 py-1.5 transition-colors duration-300 select-none pb-safe"
      style={{ borderColor: colors.border }}
      aria-label="Мобильді төменгі мәзір"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const isActive = activePregnantTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePregnantTab(item.id)}
              className="flex flex-col items-center justify-center py-1 px-2 rounded-[14px] transition-all cursor-pointer min-w-[56px]"
              style={{
                color: isActive ? colors.primary : colors.muted,
              }}
            >
              <div
                className={`p-1 rounded-[10px] transition-all ${
                  isActive ? 'scale-110 shadow-2xs' : 'hover:scale-105'
                }`}
                style={{
                  backgroundColor: isActive ? colors.badgeBg : 'transparent',
                }}
              >
                {item.icon}
              </div>
              <span
                className={`text-[10px] tracking-tight mt-0.5 ${
                  isActive ? 'font-black' : 'font-semibold'
                }`}
              >
                {language === 'kk' ? item.labelKk : item.labelRu}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
