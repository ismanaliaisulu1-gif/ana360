import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import {
  Heart,
  Calendar,
  SunMedium,
  MessageCircleHeart,
  BookMarked,
  Moon,
  Sparkles,
  Shield,
  Palette,
  ChevronRight,
  Smile,
  FileText,
} from 'lucide-react';
import { PregnantTab } from '../../types';

export const SidebarNav: React.FC = () => {
  const {
    activePregnantTab,
    setActivePregnantTab,
    theme,
    setTheme,
    language,
    activePatient,
  } = useApp();

  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  const navItems: { id: PregnantTab; labelKk: string; labelRu: string; icon: React.ReactNode; isPro?: boolean }[] = [
    {
      id: 'overview',
      labelKk: 'Басты бет',
      labelRu: 'Главная',
      icon: <Heart className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'calendar',
      labelKk: 'Жүктілік күнтізбесі',
      labelRu: 'Календарь',
      icon: <Calendar className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'routine',
      labelKk: '«Менің күнім»',
      labelRu: '«Мой день»',
      icon: <SunMedium className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'community',
      labelKk: '«Аналар ортасы»',
      labelRu: '«Круг матерей»',
      icon: <MessageCircleHeart className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'memories',
      labelKk: '«Балапанымның естеліктері»',
      labelRu: '«Воспоминания малыша»',
      icon: <BookMarked className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'calm',
      labelKk: '«Тыныштық әлемі»',
      labelRu: '«Мир спокойствия»',
      icon: <Moon className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'psychologist',
      labelKk: 'Мамандармен кеңесу',
      labelRu: 'Консультация (PRO)',
      icon: <Sparkles className="w-4 h-4 shrink-0" />,
      isPro: true,
    },
    {
      id: 'privacy',
      labelKk: 'Профиль және құпиялылық',
      labelRu: 'Профиль и доступ',
      icon: <Shield className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <aside
      className="hidden md:flex flex-col w-64 lg:w-72 shrink-0 self-start sticky top-24 rounded-[24px] bg-white p-5 shadow-sm border transition-all duration-300"
      style={{ borderColor: colors.border }}
    >
      {/* Sidebar Header / Brand Hint */}
      <div className="pb-4 mb-2 border-b flex items-center justify-between" style={{ borderColor: colors.decor }}>
        <div className="flex items-center gap-2">
          <span className="text-xl">🌷</span>
          <div>
            <h3 className="font-extrabold text-sm tracking-tight" style={{ color: colors.text }}>
              ANA 360
            </h3>
            <p className="text-[11px] font-medium" style={{ color: colors.muted }}>
              {language === 'kk' ? 'Цифрлық күнделік' : 'Цифровой дневник'}
            </p>
          </div>
        </div>

        {/* Theme Quick Badge */}
        <button
          onClick={() => setTheme(isPink ? 'blue' : 'pink')}
          title={language === 'kk' ? 'Тақырыпты ауыстыру' : 'Сменить тему'}
          className="p-1.5 rounded-[12px] border transition-all cursor-pointer hover:scale-105"
          style={{ borderColor: colors.decor, backgroundColor: colors.badgeBg }}
        >
          <Palette className="w-3.5 h-3.5" style={{ color: colors.primary }} />
        </button>
      </div>

      {/* Nav Items List */}
      <nav className="space-y-1.5 flex-1" aria-label="Басты мәзір">
        {navItems.map((item) => {
          const isActive = activePregnantTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePregnantTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-[16px] text-xs font-bold transition-all text-left cursor-pointer group ${
                isActive ? 'shadow-xs font-extrabold' : 'hover:bg-slate-50'
              }`}
              style={{
                backgroundColor: isActive ? colors.primary : 'transparent',
                color: isActive ? '#FFFFFF' : colors.text,
              }}
            >
              <div className="flex items-center gap-2.5 truncate">
                <span
                  style={{
                    color: isActive ? '#FFFFFF' : colors.primary,
                  }}
                >
                  {item.icon}
                </span>
                <span className="truncate">
                  {language === 'kk' ? item.labelKk : item.labelRu}
                </span>
              </div>

              {item.isPro ? (
                <span
                  className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : '#FEF3C7',
                    color: isActive ? '#FFFFFF' : '#92400E',
                  }}
                >
                  PRO
                </span>
              ) : (
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isActive ? 'opacity-100 translate-x-0.5 text-white' : 'opacity-0 group-hover:opacity-60 text-slate-400'
                  }`}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Patient Profile Bottom Card */}
      <div
        className="mt-5 pt-4 border-t flex items-center gap-3 p-3 rounded-[16px]"
        style={{ borderColor: colors.decor, backgroundColor: colors.badgeBg }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-2xs"
          style={{ backgroundColor: colors.primary }}
        >
          {activePatient.name[0]}
        </div>
        <div className="truncate flex-1">
          <p className="font-extrabold text-xs truncate" style={{ color: colors.text }}>
            {activePatient.name}
          </p>
          <p className="text-[11px] font-bold" style={{ color: colors.primary }}>
            {activePatient.week}-ші апта • 3-триместр
          </p>
        </div>
      </div>
    </aside>
  );
};
