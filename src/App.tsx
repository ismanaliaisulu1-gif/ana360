import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { SidebarNav } from './components/common/SidebarNav';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { FloatingButterflies } from './components/common/FloatingButterflies';
import { ButterflyTriggerButton } from './components/common/ButterflyTriggerButton';
import { ButterflyAiChatModal } from './components/common/ButterflyAiChatModal';
import { PregnantDashboard } from './components/pregnant/PregnantDashboard';
import { DoctorDashboard } from './components/doctor/DoctorDashboard';
import { HusbandDashboard } from './components/husband/HusbandDashboard';
import { PsychologistDashboard } from './components/psychologist/PsychologistDashboard';
import { MiniAudioPlayer } from './components/common/MiniAudioPlayer';
import { getTheme } from './utils/themeHelper';
import { Heart, Sparkles, CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { role, theme, toastMessage, language } = useApp();
  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  return (
    <div
      className="min-h-screen transition-colors duration-500 relative flex flex-col font-['Nunito',sans-serif]"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {/* Decorative Floating Butterflies on screen edges */}
      <FloatingButterflies />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div
            className="text-white text-xs font-black px-4 py-3 rounded-[16px] shadow-xl flex items-center gap-2 border"
            style={{
              backgroundColor: colors.text,
              borderColor: colors.border,
            }}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Top Navigation Header */}
      <Header />

      {/* Main Body Area: Desktop Left Sidebar + Central Dashboard */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex gap-6 lg:gap-8 items-start">
        {/* Desktop Left Sidebar (Visible when in pregnant role) */}
        {role === 'pregnant' && <SidebarNav />}

        {/* Central Content Panel */}
        <main className="flex-1 w-full min-w-0 pb-20 md:pb-6">
          {role === 'pregnant' && <PregnantDashboard />}
          {role === 'doctor' && <DoctorDashboard />}
          {role === 'husband' && <HusbandDashboard />}
          {role === 'psychologist' && <PsychologistDashboard />}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Visible on mobile when in pregnant role) */}
      {role === 'pregnant' && <MobileBottomNav />}

      {/* Persistent Mini Audio Player for Calm World */}
      <MiniAudioPlayer />

      {/* Small Floating Butterfly AI Assistant Trigger Button (Positioned safely above bottom nav) */}
      <ButterflyTriggerButton />

      {/* Butterfly AI Assistant Floating Dialog */}
      <ButterflyAiChatModal />

      {/* Medical Footer */}
      <footer
        className="mt-auto border-t py-6 text-center text-xs backdrop-blur-xs transition-colors duration-300"
        style={{
          borderColor: colors.decor,
          backgroundColor: 'rgba(255, 255, 255, 0.65)',
          color: colors.muted,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-4 font-bold" style={{ color: colors.text }}>
            <span className="flex items-center gap-1.5">
              <span>🌷</span>
              <span className="font-extrabold tracking-tight">ANA 360</span>
            </span>
            <span>•</span>
            <span>
              {language === 'kk' ? 'Сүйкімді цифрлық жүктілік күнделігі' : 'Уютный цифровой дневник беременности'}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 font-extrabold" style={{ color: colors.primary }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isPink ? 'Қызғылт арман' : 'Көгілдір әлем'}</span>
            </span>
          </div>

          <p className="text-[11px] max-w-2xl mx-auto leading-relaxed" style={{ color: colors.muted }}>
            {language === 'kk'
              ? 'Маңызды ескерту: Жүйедегі барлық пациенттер, талдаулар мен жазбалар — синтетикалық деректер. AI диагноз қоймайды. Түпкілікті медициналық шешімдерді дәрігер қабылдайды.'
              : 'Важное уведомление: Все данные являются синтетическими. ИИ не ставит диагноз. Медицинские решения принимает врач.'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
