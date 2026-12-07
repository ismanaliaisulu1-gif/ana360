import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import {
  Heart,
  Stethoscope,
  Users,
  Sparkles,
  RefreshCw,
  Globe,
  Palette,
  Wind,
  Bell,
  CheckCircle2,
  ChevronDown,
  User,
  Shield,
} from 'lucide-react';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const {
    role,
    setRole,
    language,
    setLanguage,
    theme,
    setTheme,
    butterfliesEnabled,
    setButterfliesEnabled,
    resetDemoData,
    setIsButterflyChatOpen,
    activePatient,
    appointments,
    riskSignals,
    t,
  } = useApp();

  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const rolesList: { id: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      id: 'pregnant',
      label: t.roles.pregnant,
      icon: <Heart className="w-3.5 h-3.5" />,
      desc: 'Айсұлу (28 апта)',
    },
    {
      id: 'doctor',
      label: t.roles.doctor,
      icon: <Stethoscope className="w-3.5 h-3.5" />,
      desc: 'Др. Жанар Серікқызы',
    },
    {
      id: 'husband',
      label: t.roles.husband,
      icon: <Users className="w-3.5 h-3.5" />,
      desc: 'Ержан (Серіктес)',
    },
    {
      id: 'psychologist',
      label: language === 'kk' ? 'Психолог' : 'Психолог',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      desc: 'Динара Нұрланқызы',
    },
  ];

  // Unread signals or notifications
  const activeSignalsCount = riskSignals.filter((s) => s.status === 'new').length;

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b shadow-2xs transition-colors duration-300"
      style={{ borderColor: colors.decor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-2 sm:gap-4">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-[16px] flex items-center justify-center shadow-xs transition-all duration-300"
              style={{ backgroundColor: colors.decor }}
            >
              <span className="text-xl select-none">🌷</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight" style={{ color: colors.text }}>
                  ANA 360
                </span>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: colors.badgeBg, color: colors.primary }}
                >
                  {isPink ? 'Қызғылт арман' : 'Көгілдір әлем'}
                </span>
              </div>
              <p className="text-xs hidden sm:block font-medium" style={{ color: colors.muted }}>
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Central Role Switcher */}
          <div
            className="flex items-center p-1 rounded-[16px] border shadow-inner"
            style={{ backgroundColor: colors.decorLight, borderColor: colors.decor }}
          >
            {rolesList.map((r) => {
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-[12px] text-xs font-bold transition-all duration-200 cursor-pointer ${
                    active ? 'shadow-2xs' : 'hover:opacity-80'
                  }`}
                  style={{
                    backgroundColor: active ? '#FFFFFF' : 'transparent',
                    color: active ? colors.primary : colors.muted,
                  }}
                >
                  <span>{r.icon}</span>
                  <span className="hidden lg:inline">{r.label}</span>
                  <span className="lg:hidden">
                    {r.id === 'pregnant' ? 'Ана' : r.id === 'doctor' ? 'Дәрігер' : r.id === 'husband' ? 'Күйеуі' : 'Психолог'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Action Controls: Theme Switcher, Notifications, Profile, Language */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Theme Toggle (Prompt requirement: "Тақырып ауыстырғышын жоғарғы панельге қой") */}
            <button
              onClick={() => setTheme(isPink ? 'blue' : 'pink')}
              title={`Тақырыпты ауыстыру: ${isPink ? '«Көгілдір әлемге» көшу' : '«Қызғылт арманға» көшу'}`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[16px] text-xs font-bold border transition-all cursor-pointer hover:scale-102 shadow-2xs"
              style={{
                backgroundColor: colors.badgeBg,
                borderColor: colors.decor,
                color: colors.primary,
              }}
            >
              <Palette className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isPink ? '🌸 Қызғылт' : '🌊 Көгілдір'}
              </span>
            </button>

            {/* Notifications Popover Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-[14px] border transition-all cursor-pointer relative shadow-2xs hover:bg-slate-50"
                style={{ borderColor: colors.decor, color: colors.text }}
                title="Хабарламалар"
              >
                <Bell className="w-4 h-4" />
                {activeSignalsCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ring-2 ring-white animate-pulse"
                    style={{ backgroundColor: colors.primary }}
                  />
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div
                  className="absolute right-0 mt-2 w-72 rounded-[20px] bg-white border shadow-xl p-4 space-y-3 z-50 animate-in fade-in duration-200"
                  style={{ borderColor: colors.decor }}
                >
                  <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: colors.decor }}>
                    <span className="font-extrabold text-xs" style={{ color: colors.text }}>
                      Хабарламалар
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: colors.badgeBg, color: colors.primary }}>
                      Жаңа: 2
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-[14px] bg-emerald-50/70 border border-emerald-100 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-emerald-950">ГТТ талдауы қалыпты</p>
                        <p className="text-[11px] text-emerald-800">Дәрігер Жанар Серікқызы мақұлдады</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-[14px] bg-slate-50 border border-slate-100 flex items-start gap-2">
                      <Heart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-800">Ержан серіктес болды</p>
                        <p className="text-[11px] text-slate-500">Келесі қабылдауға «Бірге барамын» деп растады</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Pill */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-[16px] border transition-all cursor-pointer shadow-2xs hover:bg-slate-50"
                style={{ borderColor: colors.decor }}
              >
                <div
                  className="w-7 h-7 rounded-full text-white text-xs font-extrabold flex items-center justify-center shrink-0"
                  style={{ backgroundColor: colors.primary }}
                >
                  {activePatient.name[0]}
                </div>
                <span className="text-xs font-bold hidden md:inline truncate max-w-[80px]" style={{ color: colors.text }}>
                  {activePatient.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:block" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div
                  className="absolute right-0 mt-2 w-64 rounded-[20px] bg-white border shadow-xl p-4 space-y-3 z-50 animate-in fade-in duration-200"
                  style={{ borderColor: colors.decor }}
                >
                  <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: colors.decor }}>
                    <div
                      className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center"
                      style={{ backgroundColor: colors.primary }}
                    >
                      {activePatient.name[0]}
                    </div>
                    <div className="truncate">
                      <p className="font-extrabold text-xs" style={{ color: colors.text }}>
                        {activePatient.name}
                      </p>
                      <p className="text-[11px]" style={{ color: colors.muted }}>
                        {activePatient.week}-апта • ИИН: {activePatient.iin}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between py-1 text-slate-600">
                      <span>Дәрігері:</span>
                      <span className="font-bold">{activePatient.doctorName}</span>
                    </div>
                    <div className="flex justify-between py-1 text-slate-600">
                      <span>Қан тобы:</span>
                      <span className="font-bold">{activePatient.bloodType}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      resetDemoData();
                    }}
                    className="w-full mt-2 py-2 rounded-[12px] border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-50"
                    style={{ borderColor: colors.decor, color: colors.muted }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Деректерді қайтару</span>
                  </button>
                </div>
              )}
            </div>

            {/* Language Switch */}
            <button
              onClick={() => setLanguage(language === 'kk' ? 'ru' : 'kk')}
              title="Тілді ауыстыру / Сменить язык"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-[16px] text-xs font-extrabold border transition-all cursor-pointer shadow-2xs hover:bg-slate-50"
              style={{ borderColor: colors.decor, color: colors.text }}
            >
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{language === 'kk' ? 'ҚАЗ' : 'РУС'}</span>
            </button>

            {/* Butterflies Toggle */}
            <button
              onClick={() => setButterfliesEnabled(!butterfliesEnabled)}
              title={butterfliesEnabled ? 'Көбелектерді өшіру' : 'Көбелектерді қосу'}
              className="p-2 rounded-[14px] border transition-all cursor-pointer shadow-2xs hover:bg-slate-50"
              style={{
                borderColor: colors.decor,
                color: butterfliesEnabled ? colors.primary : '#94A3B8',
                backgroundColor: butterfliesEnabled ? colors.badgeBg : '#FFFFFF',
              }}
            >
              <Wind className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
