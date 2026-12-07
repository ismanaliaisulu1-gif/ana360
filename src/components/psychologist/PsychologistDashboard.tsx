import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  Video,
  MessageCircle,
  Users,
  Lock,
  FileEdit,
  CheckCircle2,
  AlertCircle,
  Save,
  Plus,
  ShieldCheck,
  Heart,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { PsychologistConsultation } from '../../types';

export const PsychologistDashboard: React.FC = () => {
  const {
    psychologistConsultations,
    updatePsychologistPrivateNote,
    theme,
    language,
    showToast,
  } = useApp();

  const isPink = theme === 'pink';

  // Active selected consultation to write notes or edit homework
  const [selectedConsultation, setSelectedConsultation] = useState<PsychologistConsultation | null>(
    psychologistConsultations[0] || null
  );

  const [noteDraft, setNoteDraft] = useState(
    selectedConsultation?.psychologistPrivateNotes || ''
  );

  const [newHomeworkInput, setNewHomeworkInput] = useState('');

  const handleSelectConsultation = (c: PsychologistConsultation) => {
    setSelectedConsultation(c);
    setNoteDraft(c.psychologistPrivateNotes || '');
  };

  const handleSaveNotes = () => {
    if (!selectedConsultation) return;
    updatePsychologistPrivateNote(selectedConsultation.id, noteDraft);
    showToast(language === 'kk' ? 'Психологтың құпия жазбасы сақталды!' : 'Приватная заметка психолога сохранена!');
  };

  const handleAddHomework = () => {
    if (!selectedConsultation || !newHomeworkInput.trim()) return;
    // Add to current consultation's homework tasks in state
    selectedConsultation.homeworkTasks = [
      ...selectedConsultation.homeworkTasks,
      newHomeworkInput.trim(),
    ];
    setNewHomeworkInput('');
    showToast(language === 'kk' ? 'Үй тапсырмасы науқасқа ұсынылды!' : 'Задание добавлено для пациентки!');
  };

  return (
    <div className="space-y-6">
      {/* 1. Specialist Header */}
      <div className="bg-linear-to-r from-purple-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-purple-400 text-slate-950">
              <span>🧠</span>
              <span>Перинаталды психолог кабинеті</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {language === 'kk' ? 'Маман жұмыс үстелі' : 'Кабинет специалиста'}
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 leading-relaxed">
              {language === 'kk'
                ? 'Қабылдау кестесі, сұраныстар мен құпия сессия жазбалары. Медициналық карталарға автоматты қол жеткізу шектелген (Этикалық құпиялылық кепілі).'
                : 'Расписание консультаций, запросы и приватные протоколы. Доступ к медицинским картам строго закрыт (Этический кодекс).'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/20 text-center shrink-0">
            <div className="text-2xl font-black text-amber-300">
              {psychologistConsultations.length}
            </div>
            <div className="text-[11px] text-purple-200 font-bold">
              {language === 'kk' ? 'Бүгінгі кеңестер' : 'Консультации сегодня'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Privacy & Access Banner */}
      <div className="bg-purple-50 border border-purple-200/80 rounded-2xl p-4 flex items-center justify-between text-xs text-purple-950">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-purple-600 shrink-0" />
          <span>
            {language === 'kk'
              ? 'Этикалық шекара сақталған: Бұл кабинеттегі жазбалар тек сізге тиесілі және пациенттің гинекологына немесе күйеуіне ашылмайды.'
              : 'Этическая конфиденциальность соблюдена: Ваши протоколы и заметки не передаются врачам-акушерам или родственникам.'}
          </span>
        </div>
        <span className="hidden sm:inline font-bold text-purple-700 bg-white px-2.5 py-1 rounded-lg border border-purple-200">
          🔒 SSL 256-bit
        </span>
      </div>

      {/* 3. Main Split View: Consultations List & Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Scheduled Appointments & Requests */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-600" />
              <span>{language === 'kk' ? 'Кеңес сұраулары мен кесте' : 'Запросы и расписание'}</span>
            </h3>
            <span className="text-xs font-bold text-slate-400">
              {psychologistConsultations.length}
            </span>
          </div>

          <div className="space-y-3">
            {psychologistConsultations.map((c) => {
              const isSelected = selectedConsultation?.id === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => handleSelectConsultation(c)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-purple-50/90 border-purple-300 ring-2 ring-purple-200 shadow-sm'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-extrabold text-sm text-slate-800">
                      {c.patientName}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        c.type === 'couple'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {c.type === 'couple'
                        ? (language === 'kk' ? 'Жұптық' : 'Парная')
                        : (language === 'kk' ? 'Жеке' : 'Индивидуально')}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-purple-500" />
                      <span>{c.date} • {c.time}</span>
                    </span>
                    <span className="flex items-center gap-1 font-bold text-slate-600">
                      {c.consultationType === 'video' ? '🎥 Бейне' : '💬 Чат'}
                    </span>
                  </div>

                  {c.topicNote && (
                    <div className="text-[11px] text-slate-600 bg-white/80 p-2 rounded-xl border border-slate-100 line-clamp-2">
                      <span className="font-bold text-slate-800">Сұраныс:</span> {c.topicNote}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Consultation Workspace */}
        <div className="lg:col-span-2 space-y-5">
          {selectedConsultation ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-black text-slate-800">
                      {selectedConsultation.patientName}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                      {selectedConsultation.type === 'couple'
                        ? (language === 'kk' ? 'Жұптық сессия (ерлі-зайыпты)' : 'Парная сессия')
                        : (language === 'kk' ? 'Жеке сессия' : 'Индивидуальная')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                    <span>{selectedConsultation.date} • {selectedConsultation.time}</span>
                    <span>•</span>
                    <span>Формат: {selectedConsultation.consultationType === 'video' ? 'Бейнебайланыс' : 'Чат'}</span>
                  </p>
                </div>

                {selectedConsultation.consultationType === 'video' && (
                  <button
                    onClick={() => showToast(language === 'kk' ? 'Бейнебөлмеге қосылу басталды...' : 'Подключение к видеокомнате...')}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <Video className="w-4 h-4" />
                    <span>{language === 'kk' ? 'Бейнекеңесті бастау' : 'Начать видеосессию'}</span>
                  </button>
                )}
              </div>

              {/* Patient's Pre-Session Topic Note («Не туралы сөйлескім келеді?») */}
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-1.5">
                <span className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-purple-600" />
                  <span>{language === 'kk' ? 'Әйел толтырған сауалнама: «Не туралы сөйлескім келеді?»' : 'Анкета пациентки: «О чем я хочу поговорить?»'}</span>
                </span>
                <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                  {selectedConsultation.topicNote || (language === 'kk' ? 'Арнайы жазба көрсетілмеген' : 'Заметка не заполнена')}
                </p>
              </div>

              {/* Private Psychologist Clinical Session Protocol / Notes */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold text-slate-700 flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-purple-600" />
                    <span>{language === 'kk' ? 'Психологтың жеке құпия жазбалары (Тек сізге көрінеді)' : 'Приватные заметки психолога (Видите только вы)'}</span>
                  </label>
                  <span className="text-[10px] text-slate-400">
                    {language === 'kk' ? 'Науқасқа да, дәрігерге де көрінбейді' : 'Не видно пациентке и врачам'}
                  </span>
                </div>
                <textarea
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  rows={4}
                  placeholder={
                    language === 'kk'
                      ? 'Сессия барысы: Эмоциялық фон, уайым дәрежесі, когнитивтік деструкциялар, ұсынылған жаттығулар...'
                      : 'Ход сессии: Эмоциональный фон, уровень тревожности, предложенные практики...'
                  }
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-purple-300 resize-none font-mono"
                />
                <div className="flex justify-end">
                  <button
                    onClick={handleSaveNotes}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{language === 'kk' ? 'Жазбаны сақтау' : 'Сохранить заметку'}</span>
                  </button>
                </div>
              </div>

              {/* Homework Tasks Assignment for Patient */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'kk' ? 'Әйелге ұсынылатын үй тапсырмалары' : 'Домашние задания для пациентки'}</span>
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {language === 'kk' ? 'Әйел оны өзінің «Менің күнім» кестесіне сақтай алады' : 'Пациентка сможет добавить в «Мой день»'}
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedConsultation.homeworkTasks.map((t, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 flex items-center justify-between"
                    >
                      <span>• {t}</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {language === 'kk' ? 'Тапсырылды' : 'Назначено'}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Add new homework input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newHomeworkInput}
                    onChange={(e) => setNewHomeworkInput(e.target.value)}
                    placeholder={
                      language === 'kk'
                        ? 'Мысалы: 4-7-8 тыныс алу жаттығуын кешкі 21:00-де жасау'
                        : 'Например: Дыхательная практика перед сном 10 минут'
                    }
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-purple-300"
                  />
                  <button
                    onClick={handleAddHomework}
                    className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'kk' ? 'Тапсырма қосу' : 'Добавить'}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-200/80">
              {language === 'kk' ? 'Кеңес таңдалмады' : 'Консультация не выбрана'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
