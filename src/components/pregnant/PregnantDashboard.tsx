import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import { getWeekDevelopmentInfo } from '../../mockData';
import {
  Calendar as CalendarIcon,
  Clock,
  Heart,
  FileText,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  Plus,
  Share2,
  Shield,
  Smile,
  Users,
  Eye,
  Check,
  SunMedium,
  MessageCircleHeart,
  Moon,
  BookMarked,
  Info,
  CalendarCheck2,
  Stethoscope,
  ChevronLeft,
} from 'lucide-react';
import babyCloudImg from '../../assets/images/cute_baby_cloud_1793723951959.jpg';
import { ConditionDiaryModal } from './ConditionDiaryModal';
import { ReadyForVisitModal } from './ReadyForVisitModal';
import { DocumentViewerModal } from './DocumentViewerModal';
import { SupportRequestModal } from './SupportRequestModal';
import { PregnancyCalendarView } from './PregnancyCalendarView';
import { CommunityView } from './CommunityView';
import { DailyRoutineView } from './DailyRoutineView';
import { PsychologistSection } from './PsychologistSection';
import { CalmWorldSection } from './CalmWorldSection';
import { BabyMemoriesSection } from './BabyMemoriesSection';
import { MedicalDocument, Appointment, PregnantTab } from '../../types';

export const PregnantDashboard: React.FC = () => {
  const {
    activePatient,
    diaryEntries,
    appointments,
    tasks,
    timeline,
    documents,
    permissions,
    pregnantUpdatePermissions,
    theme,
    language,
    t,
    activePregnantTab,
    setActivePregnantTab,
    weekNotes,
    saveWeekNote,
  } = useApp();

  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  // Modals state
  const [isDiaryModalOpen, setIsDiaryModalOpen] = useState(false);
  const [isReadyModalOpen, setIsReadyModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<MedicalDocument | null>(null);

  // Home interactive calendar week inspection
  const [homeCalendarWeek, setHomeCalendarWeek] = useState<number>(activePatient.week || 28);
  const selectedWeekInfo = getWeekDevelopmentInfo(homeCalendarWeek);

  // Next upcoming appointment
  const nextAppointment = appointments.find((a) => a.status !== 'completed') || appointments[0];

  // Today's tasks
  const todayTasks = tasks.slice(0, 4);
  const completedTasksCount = todayTasks.filter((t) => t.status === 'completed').length;

  // Husband attendance status for upcoming appointments
  const husbandAttendingApp = appointments.find((a) => a.husbandAttending === true);

  // Latest diary entry
  const latestDiary = diaryEntries[0];

  // First name extracted from profile as requested ("Есімді профильден ал")
  const firstName = activePatient.name.split(' ')[0] || 'Айсұлу';

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. OVERVIEW (БАСТЫ БЕТ) */}
      {activePregnantTab === 'overview' && (
        <div className="space-y-6 sm:space-y-8">
          {/* A. Үлкен қарсы алу карточкасы (Big Warm Greeting Card) */}
          <section
            className="rounded-[24px] p-6 sm:p-8 sm:py-9 shadow-sm border transition-all duration-300 relative overflow-hidden"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: colors.border,
            }}
          >
            {/* Background gentle ambient wash */}
            <div
              className="absolute -top-16 -right-16 w-80 h-80 rounded-full blur-3xl opacity-35 pointer-events-none"
              style={{ backgroundColor: colors.decor }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Left Column Text */}
              <div className="space-y-4 text-center md:text-left max-w-xl">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black shadow-2xs border"
                  style={{
                    backgroundColor: colors.badgeBg,
                    borderColor: colors.border,
                    color: colors.primary,
                  }}
                >
                  <span className="text-sm">🌷</span>
                  <span>
                    {activePatient.week}-ші апта • {activePatient.trimester}-триместр • {selectedWeekInfo.babyFruit}
                  </span>
                </div>

                <h1
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight"
                  style={{ color: colors.text }}
                >
                  {language === 'kk' ? `Сәлем, ${firstName} 🌷` : `Привет, ${firstName} 🌷`}
                </h1>

                <p
                  className="text-base sm:text-lg leading-relaxed font-medium"
                  style={{ color: colors.muted }}
                >
                  {t.pregnant.subGreeting}
                </p>

                {/* Primary Action Button: «Жағдайымды жазу» */}
                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <button
                    onClick={() => setIsDiaryModalOpen(true)}
                    className="px-6 py-3.5 rounded-[16px] text-sm sm:text-base font-extrabold text-white shadow-md transition-all hover:scale-102 cursor-pointer flex items-center gap-2 active:scale-98"
                    style={{
                      backgroundColor: colors.primary,
                    }}
                  >
                    <Plus className="w-5 h-5" />
                    <span>{t.pregnant.writeStateBtn}</span>
                  </button>

                  <button
                    onClick={() => setIsReadyModalOpen(true)}
                    className="px-5 py-3.5 rounded-[16px] text-xs sm:text-sm font-bold border transition-all hover:scale-102 cursor-pointer flex items-center gap-2 shadow-2xs hover:bg-slate-50"
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderColor: colors.border,
                      color: colors.text,
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>{language === 'kk' ? '«Қабылдауға дайынмын» есебі' : 'Отчет «Готова к приему»'}</span>
                  </button>
                </div>
              </div>

              {/* Right Column Illustration (Stacks neatly below text on mobile) */}
              <div className="relative shrink-0 flex flex-col items-center">
                <div
                  className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-[24px] overflow-hidden shadow-md border-4 border-white animate-cloud-pulse"
                >
                  <img
                    src={babyCloudImg}
                    alt="Сүйкімді сәби бұлт үстінде"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-center text-white text-[11px] font-extrabold backdrop-blur-xs bg-black/30 rounded-[12px] py-1 px-2 shadow-2xs">
                    {language === 'kk' ? 'Балапан өсіп келеді (~1000г) 🐣' : 'Малыш растет (~1000г) 🐣'}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* B. Қарсы алу блогының астындағы үш карточка (Three Action Cards) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-label="Басты көрсеткіштер">
            {/* Card 1: «Келесі қабылдау» */}
            <div
              className="rounded-[24px] bg-white p-6 border shadow-sm transition-all duration-200 flex flex-col justify-between space-y-4 hover:shadow-md"
              style={{ borderColor: colors.border }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-xl shadow-2xs"
                    style={{ backgroundColor: colors.badgeBg, color: colors.primary }}
                  >
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <span
                    className="text-xs font-extrabold px-2.5 py-1 rounded-full border"
                    style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                  >
                    {nextAppointment ? nextAppointment.date : 'Жоспарланған'}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold mb-1" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Келесі қабылдау' : 'Следующий прием'}
                </h3>

                <p className="text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                  {nextAppointment ? nextAppointment.title : 'Дәрігер кеңесі'}
                </p>

                {nextAppointment && (
                  <div className="mt-3 text-xs space-y-1 font-medium" style={{ color: colors.muted }}>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" style={{ color: colors.primary }} />
                      <span>{nextAppointment.time} • {nextAppointment.doctorName}</span>
                    </p>
                    <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 p-1.5 rounded-[10px] border border-emerald-100 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {husbandAttendingApp
                          ? (language === 'kk' ? 'Ержан: «Бірге барамын» ✓' : 'Муж пойдет вместе ✓')
                          : (language === 'kk' ? 'Серіктес шақырылды' : 'Партнер приглашен')}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t" style={{ borderColor: colors.decor }}>
                <button
                  onClick={() => setActivePregnantTab('calendar')}
                  className="w-full py-2.5 rounded-[16px] text-xs font-extrabold border transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: colors.border, color: colors.primary }}
                >
                  <span>{language === 'kk' ? 'Толығырақ' : 'Подробнее'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2: «Бүгінгі жоспар» */}
            <div
              className="rounded-[24px] bg-white p-6 border shadow-sm transition-all duration-200 flex flex-col justify-between space-y-4 hover:shadow-md"
              style={{ borderColor: colors.border }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-xl shadow-2xs"
                    style={{ backgroundColor: colors.badgeBg, color: colors.primary }}
                  >
                    <SunMedium className="w-6 h-6" />
                  </div>
                  <span
                    className="text-xs font-extrabold px-2.5 py-1 rounded-full border"
                    style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                  >
                    {completedTasksCount} / {todayTasks.length} орындалды
                  </span>
                </div>

                <h3 className="text-lg font-extrabold mb-1" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Бүгінгі жоспар' : 'План на сегодня'}
                </h3>

                <p className="text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                  {todayTasks[0]?.title || 'Күнделікті пайдалы әдеттер мен тамақтану'}
                </p>

                {/* Progress Mini Bar */}
                <div className="mt-3 space-y-1.5">
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round((completedTasksCount / Math.max(1, todayTasks.length)) * 100)}%`,
                        backgroundColor: colors.primary,
                      }}
                    />
                  </div>
                  <p className="text-[11px] font-bold" style={{ color: colors.muted }}>
                    Күн тәртібі бойынша 4 негізгі қадам белгіленген
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t" style={{ borderColor: colors.decor }}>
                <button
                  onClick={() => setActivePregnantTab('routine')}
                  className="w-full py-2.5 rounded-[16px] text-xs font-extrabold border transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: colors.border, color: colors.primary }}
                >
                  <span>{language === 'kk' ? 'Толығырақ' : 'Подробнее'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 3: «Көңіл күйім» */}
            <div
              className="rounded-[24px] bg-white p-6 border shadow-sm transition-all duration-200 flex flex-col justify-between space-y-4 hover:shadow-md"
              style={{ borderColor: colors.border }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-2xl shadow-2xs"
                    style={{ backgroundColor: colors.badgeBg }}
                  >
                    🌸
                  </div>
                  <span
                    className="text-xs font-extrabold px-2.5 py-1 rounded-full border"
                    style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                  >
                    {latestDiary ? latestDiary.date : 'Бүгін'}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold mb-1" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Көңіл күйім' : 'Мое настроение'}
                </h3>

                <p className="text-sm font-medium leading-relaxed line-clamp-2" style={{ color: colors.muted }}>
                  {latestDiary?.rawText || 'Бүгінгі көңіл күй мен өзіңізді қалай сезініп тұрғаныңызды жазыңыз.'}
                </p>

                {latestDiary && (
                  <div className="mt-3 flex items-center gap-2 text-xs font-bold" style={{ color: colors.muted }}>
                    <span className="text-xl">
                      {latestDiary.mood === 'great' ? '🥰' : latestDiary.mood === 'calm' ? '🌸' : latestDiary.mood === 'anxious' ? '🌿' : '😴'}
                    </span>
                    <span>Ұйқы ұзақтығы: {latestDiary.sleepHours} сағат</span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t" style={{ borderColor: colors.decor }}>
                <button
                  onClick={() => setIsDiaryModalOpen(true)}
                  className="w-full py-2.5 rounded-[16px] text-xs font-extrabold border transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: colors.border, color: colors.primary }}
                >
                  <span>{language === 'kk' ? 'Жағдайды көру / Толығырақ' : 'Посмотреть / Подробнее'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* C. Интерактивті жүктілік күнтізбесі (Interactive Pregnancy Calendar on Home) */}
          <section
            className="rounded-[24px] bg-white p-6 sm:p-8 border shadow-sm space-y-6 transition-all duration-300"
            style={{ borderColor: colors.border }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: colors.decor }}>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Жүктілік күнтізбесі' : 'Календарь беременности'}
                </h2>
                <p className="text-xs sm:text-sm font-medium" style={{ color: colors.muted }}>
                  {language === 'kk'
                    ? 'Апталарды көлденең айналдырып, сәбидің дамуы мен ағзаңыздағы өзгерістерді бақылаңыз'
                    : 'Листайте недели горизонтально для просмотра развития малыша и рекомендаций'}
                </p>
              </div>

              <button
                onClick={() => setActivePregnantTab('calendar')}
                className="px-4 py-2 rounded-[16px] text-xs font-extrabold border flex items-center gap-1.5 self-start sm:self-auto cursor-pointer hover:bg-slate-50"
                style={{ borderColor: colors.border, color: colors.primary }}
              >
                <span>{language === 'kk' ? 'Толық күнтізбеге өту' : 'Перейти в календарь'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Horizontal 1-40 Weeks Ribbon ("Апталар көлденең айналдырылсын") */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold" style={{ color: colors.muted }}>
                <span>1-апта</span>
                <span className="font-extrabold" style={{ color: colors.primary }}>
                  {language === 'kk' ? `Таңдалған апта: ${homeCalendarWeek}-апта` : `Выбрана неделя: ${homeCalendarWeek}`}
                </span>
                <span>40-апта</span>
              </div>

              <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-thin">
                {Array.from({ length: 40 }, (_, i) => i + 1).map((wk) => {
                  const isSelected = homeCalendarWeek === wk;
                  const isCurrent = activePatient.week === wk;

                  return (
                    <button
                      key={wk}
                      onClick={() => setHomeCalendarWeek(wk)}
                      className={`shrink-0 w-13 h-16 rounded-[18px] border flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                        isSelected
                          ? 'shadow-md scale-105 font-black text-white'
                          : isCurrent
                          ? 'border-2 font-bold'
                          : 'hover:bg-slate-50'
                      }`}
                      style={{
                        backgroundColor: isSelected
                          ? colors.primary
                          : isCurrent
                          ? colors.badgeBg
                          : '#FFFFFF',
                        borderColor: isSelected
                          ? colors.primary
                          : isCurrent
                          ? colors.primary
                          : colors.border,
                        color: isSelected
                          ? '#FFFFFF'
                          : isCurrent
                          ? colors.primary
                          : colors.text,
                      }}
                    >
                      <span className="text-[10px] uppercase font-bold tracking-tight">апта</span>
                      <span className="text-base font-black">{wk}</span>
                      {isCurrent && !isSelected && (
                        <span
                          className="w-1.5 h-1.5 rounded-full absolute bottom-1.5"
                          style={{ backgroundColor: colors.primary }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Week Info Accordion/Card ("Таңдалған аптаның ақпараты төменде ашылсын") */}
            <div
              className="p-5 sm:p-6 rounded-[20px] border space-y-5 animate-in fade-in duration-200"
              style={{ backgroundColor: colors.decorLight, borderColor: colors.border }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-[16px] text-white font-black text-lg flex items-center justify-center shrink-0 shadow-2xs"
                    style={{ backgroundColor: colors.primary }}
                  >
                    {homeCalendarWeek}
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: colors.primary }}>
                      {selectedWeekInfo.trimester}-триместр • {selectedWeekInfo.babyFruit}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold" style={{ color: colors.text }}>
                      {homeCalendarWeek}-ші апта: Сәби мен ананың дамуы
                    </h3>
                  </div>
                </div>

                <span
                  className="px-3 py-1 rounded-full text-xs font-bold border self-start sm:self-auto"
                  style={{ backgroundColor: '#FFFFFF', borderColor: colors.border, color: colors.text }}
                >
                  Болжамды салмақ: ~{Math.round(Math.pow(homeCalendarWeek / 40, 2.8) * 3500)} г
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                {/* Baby Development */}
                <div className="bg-white p-4 rounded-[16px] border space-y-1.5 shadow-2xs" style={{ borderColor: colors.border }}>
                  <h4 className="font-extrabold flex items-center gap-1.5" style={{ color: colors.primary }}>
                    <span>👶</span>
                    <span>{language === 'kk' ? 'Сәбидің дамуы:' : 'Развитие малыша:'}</span>
                  </h4>
                  <p className="leading-relaxed" style={{ color: colors.text }}>
                    {selectedWeekInfo.babyDevelopment}
                  </p>
                </div>

                {/* Maternal Changes */}
                <div className="bg-white p-4 rounded-[16px] border space-y-1.5 shadow-2xs" style={{ borderColor: colors.border }}>
                  <h4 className="font-extrabold flex items-center gap-1.5" style={{ color: colors.primary }}>
                    <span>🌸</span>
                    <span>{language === 'kk' ? 'Ана ағзасындағы өзгерістер:' : 'Изменения у мамы:'}</span>
                  </h4>
                  <p className="leading-relaxed" style={{ color: colors.text }}>
                    {selectedWeekInfo.maternalChanges}
                  </p>
                </div>
              </div>

              {/* Recommended Medical Checks */}
              {selectedWeekInfo.medicalChecks.length > 0 && (
                <div className="bg-white p-4 rounded-[16px] border space-y-2 shadow-2xs" style={{ borderColor: colors.border }}>
                  <h4 className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5" style={{ color: colors.text }}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{language === 'kk' ? 'Дәрігер белгілеген тексерулер мен қабылдаулар:' : 'Рекомендованные осмотры и анализы:'}</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedWeekInfo.medicalChecks.map((chk, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-[10px] text-xs font-bold border"
                        style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                      >
                        • {chk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* D. Төменірек қосымша бөлімдердің 4 карточкасы (Additional Feature Cards) */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: colors.text }}>
              {language === 'kk' ? 'Қосымша қамқорлық бөлімдері' : 'Дополнительные разделы заботы'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Card 1: «Тыныштық әлемі» */}
              <div
                onClick={() => setActivePregnantTab('calm')}
                className="rounded-[24px] bg-white p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
                style={{ borderColor: colors.border }}
              >
                <div className="space-y-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: colors.badgeBg }}
                  >
                    🌙
                  </div>
                  <h3 className="text-lg font-extrabold" style={{ color: colors.text }}>
                    {language === 'kk' ? 'Тыныштық әлемі' : 'Мир спокойствия'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                    {language === 'kk'
                      ? 'Табиғат үні, жаңбыр сыбдыры және бесік жырымен демалу плеері.'
                      : 'Живые расслабляющие звуки природы, дождя и колыбельных для отдыха.'}
                  </p>
                </div>
                <div className="pt-3 border-t" style={{ borderColor: colors.decor }}>
                  <span className="text-xs font-extrabold flex items-center justify-between" style={{ color: colors.primary }}>
                    <span>{language === 'kk' ? 'Әуенді қосу' : 'Слушать'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Card 2: «Аналар ортасы» */}
              <div
                onClick={() => setActivePregnantTab('community')}
                className="rounded-[24px] bg-white p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
                style={{ borderColor: colors.border }}
              >
                <div className="space-y-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: colors.badgeBg }}
                  >
                    💬
                  </div>
                  <h3 className="text-lg font-extrabold" style={{ color: colors.text }}>
                    {language === 'kk' ? 'Аналар ортасы' : 'Круг матерей'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                    {language === 'kk'
                      ? 'Жүкті әйелдердің жеке тәжірибелері, жылы қолдауы және сұрақтары.'
                      : 'Сообщество мам: личный опыт, теплые советы и взаимная поддержка.'}
                  </p>
                </div>
                <div className="pt-3 border-t" style={{ borderColor: colors.decor }}>
                  <span className="text-xs font-extrabold flex items-center justify-between" style={{ color: colors.primary }}>
                    <span>{language === 'kk' ? 'Қауымдастыққа өту' : 'В сообщество'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Card 3: «Балапанымның естеліктері» */}
              <div
                onClick={() => setActivePregnantTab('memories')}
                className="rounded-[24px] bg-white p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
                style={{ borderColor: colors.border }}
              >
                <div className="space-y-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: colors.badgeBg }}
                  >
                    📖
                  </div>
                  <h3 className="text-lg font-extrabold" style={{ color: colors.text }}>
                    {language === 'kk' ? 'Балапанымның естеліктері' : 'Воспоминания малыша'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                    {language === 'kk'
                      ? '40 апталық фото-альбом, сәбиге арналған дауыстық хаттар мұрағаты.'
                      : 'Альбом памяти 40 недель с фотографиями и письмами малышу.'}
                  </p>
                </div>
                <div className="pt-3 border-t" style={{ borderColor: colors.decor }}>
                  <span className="text-xs font-extrabold flex items-center justify-between" style={{ color: colors.primary }}>
                    <span>{language === 'kk' ? 'Альбомды ашу' : 'Открыть альбом'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Card 4: «Мамандармен кеңесу (PRO)» */}
              <div
                onClick={() => setActivePregnantTab('psychologist')}
                className="rounded-[24px] bg-white p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group relative overflow-hidden"
                style={{ borderColor: colors.border }}
              >
                {/* Delicate gold badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                    PRO
                  </span>
                </div>

                <div className="space-y-3">
                  <div
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: colors.badgeBg }}
                  >
                    🧠
                  </div>
                  <h3 className="text-lg font-extrabold" style={{ color: colors.text }}>
                    {language === 'kk' ? 'Мамандармен кеңесу' : 'Консультации специалистов'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: colors.muted }}>
                    {language === 'kk'
                      ? 'Перинаталды психологпен және акушер-гинекологпен жеке бейнекеңес.'
                      : 'Личные видеоконсультации с перинатальным психологом и гинекологом.'}
                  </p>
                </div>
                <div className="pt-3 border-t" style={{ borderColor: colors.decor }}>
                  <span className="text-xs font-extrabold flex items-center justify-between" style={{ color: colors.primary }}>
                    <span>{language === 'kk' ? 'Жазылу' : 'Записаться'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. DEDICATED FULL TAB VIEWS (Preserving all existing functionality) */}

      {/* TAB: PREGNANCY CALENDAR */}
      {activePregnantTab === 'calendar' && <PregnancyCalendarView />}

      {/* TAB: DAILY ROUTINE («МЕНІҢ КҮНІМ») */}
      {activePregnantTab === 'routine' && <DailyRoutineView />}

      {/* TAB: COMMUNITY («АНАЛАР ОРТАСЫ») */}
      {activePregnantTab === 'community' && <CommunityView />}

      {/* TAB: BABY MEMORIES ALBUM («БАЛАПАНЫМНЫҢ ЕСТЕЛІКТЕРІ») */}
      {activePregnantTab === 'memories' && <BabyMemoriesSection />}

      {/* TAB: CALM WORLD AUDIO PLAYER («ТЫНЫШТЫҚ ӘЛЕМІ») */}
      {activePregnantTab === 'calm' && <CalmWorldSection />}

      {/* TAB: ANA 360 PRO: PSYCHOLOGIST & SPECIALISTS */}
      {activePregnantTab === 'psychologist' && <PsychologistSection />}

      {/* TAB: PRIVACY & PROFILE SETTINGS */}
      {activePregnantTab === 'privacy' && (
        <div
          className="rounded-[24px] bg-white p-6 sm:p-8 border shadow-sm space-y-6"
          style={{ borderColor: colors.border }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: colors.decor }}>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold" style={{ color: colors.text }}>
                {language === 'kk' ? 'Профиль және күйеуіммен бөлісу' : 'Профиль и доступ для мужа'}
              </h2>
              <p className="text-xs sm:text-sm font-medium" style={{ color: colors.muted }}>
                {language === 'kk'
                  ? 'Ақпаратты өзіңіз таңдап бөлісесіз. Рұқсатты кез келген уақытта қайтарып алуға болады.'
                  : 'Вы полностью управляете тем, что видит муж. Доступ можно отозвать в любой момент.'}
              </p>
            </div>
            <div
              className="flex items-center gap-2 p-2 rounded-[14px] border self-start"
              style={{ backgroundColor: colors.badgeBg, borderColor: colors.border }}
            >
              <span className="text-xs font-bold" style={{ color: colors.muted }}>Шақыру коды:</span>
              <span className="font-mono font-black text-xs px-2 py-0.5 rounded-lg bg-white border" style={{ color: colors.primary, borderColor: colors.border }}>
                {permissions.inviteCode}
              </span>
            </div>
          </div>

          {/* Granular permission toggles */}
          <div className="space-y-3">
            {[
              {
                key: 'shareAppointments' as const,
                title: 'Қабылдау күндерін бөлісу',
                desc: 'Күйеуіңіз дәрігер қабылдаулары мен УДЗ күндерін көріп, «Бірге барамын» деп растай алады.',
              },
              {
                key: 'shareSupportRequests' as const,
                title: 'Қолдау өтініштерін бөлісу',
                desc: 'Дәріханадан дәрі әкелу, кешкі серуен, таза ауа сияқты жеке өтініштеріңіз көрінеді.',
              },
              {
                key: 'shareTasks' as const,
                title: 'Ортақ тапсырмалар мен жүктілік мақсаттары',
                desc: 'Сәби бөлмесін дайындау, флюорография нәтижесін алу тапсырмаларын бірге қадағалау.',
              },
              {
                key: 'shareMaternityBag' as const,
                title: 'Перзентхана сөмкесінің тізімі',
                desc: 'Босануға қажетті заттардың тізімі (құжаттар, киім-кешек, нәресте заттары) күйеуіңізге де қолжетімді болады.',
              },
            ].map((item) => {
              const isChecked = permissions[item.key];
              return (
                <div
                  key={item.key}
                  className="p-4 rounded-[18px] border flex items-center justify-between gap-4 transition-all"
                  style={{ backgroundColor: isChecked ? colors.decorLight : '#FAFAFA', borderColor: colors.border }}
                >
                  <div>
                    <h4 className="font-extrabold text-sm" style={{ color: colors.text }}>
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed mt-0.5" style={{ color: colors.muted }}>
                      {item.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => pregnantUpdatePermissions({ [item.key]: !isChecked })}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-hidden ${
                      isChecked ? '' : 'bg-slate-300'
                    }`}
                    style={{ backgroundColor: isChecked ? colors.primary : undefined }}
                    role="switch"
                    aria-checked={isChecked}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform mt-1 ${
                        isChecked ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Medical Privacy Guarantee Box */}
          <div className="p-4.5 rounded-[18px] bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <Shield className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-emerald-950">
                {language === 'kk' ? 'Медициналық құпиялылық кепілдігі' : 'Гарантия медицинской тайны'}
              </p>
              <p className="text-[11px] text-emerald-800 leading-relaxed mt-0.5">
                {language === 'kk'
                  ? 'Сіздің жеке жағдай күнделігіңіз, қауіп сигналдары мен зертханалық құжаттардың толық түпнұсқасы күйеуіңіздің кабинетіне автоматты түрде АШЫЛМАЙДЫ. Егер жоғарыдағы рұқсаттарды өшірсеңіз, тиісті мәліметтер бірден жабылады.'
                  : 'Ваш личный дневник, сигналы риска и полные медицинские документы НЕ передаются мужу автоматически.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODALS */}
      <ConditionDiaryModal
        isOpen={isDiaryModalOpen}
        onClose={() => setIsDiaryModalOpen(false)}
      />
      <ReadyForVisitModal
        isOpen={isReadyModalOpen}
        onClose={() => setIsReadyModalOpen(false)}
      />
      <DocumentViewerModal
        document={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
      <SupportRequestModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />
    </div>
  );
};
