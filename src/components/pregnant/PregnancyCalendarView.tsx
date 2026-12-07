import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  CheckCircle2,
  Trash2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Info,
  Heart,
  FileText,
  AlertCircle,
  Edit3,
  Save,
  Check,
} from 'lucide-react';
import { getWeekDevelopmentInfo } from '../../mockData';
import { CalendarPlanCategory, CalendarPlanItem } from '../../types';

export const PregnancyCalendarView: React.FC = () => {
  const {
    pregnancyWeek,
    estimatedDueDate,
    updatePregnancyCalc,
    calendarPlans,
    addCalendarPlan,
    toggleCalendarPlanCompleted,
    deleteCalendarPlan,
    weekNotes,
    saveWeekNote,
    theme,
    language,
    appointments,
  } = useApp();

  const isPink = theme === 'pink';

  // Calculator inputs
  const [inputWeek, setInputWeek] = useState<number>(pregnancyWeek);
  const [inputDueDate, setInputDueDate] = useState<string>(estimatedDueDate);
  const [isEditingCalc, setIsEditingCalc] = useState<boolean>(false);

  // Selected week for week inspector
  const [selectedWeek, setSelectedWeek] = useState<number>(pregnancyWeek);
  const weekInfo = getWeekDevelopmentInfo(selectedWeek);

  // Week note input
  const [customWeekNote, setCustomWeekNote] = useState<string>(
    weekNotes[selectedWeek] || ''
  );

  // Filter plans category
  const [selectedCategory, setSelectedCategory] = useState<CalendarPlanCategory | 'all'>('all');

  // New plan modal/form state
  const [showAddPlan, setShowAddPlan] = useState<boolean>(false);
  const [newPlanTitle, setNewPlanTitle] = useState('');
  const [newPlanDate, setNewPlanDate] = useState('2026-04-03');
  const [newPlanTime, setNewPlanTime] = useState('12:00');
  const [newPlanCategory, setNewPlanCategory] = useState<CalendarPlanCategory>('personal');
  const [newPlanNote, setNewPlanNote] = useState('');

  // Calculate days remaining
  const today = new Date();
  const due = new Date(estimatedDueDate);
  const diffTime = due.getTime() - today.getTime();
  const diffDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const weeksRemaining = Math.max(0, Math.ceil(diffDays / 7));

  const handleSaveCalc = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputDueDate !== estimatedDueDate) {
      updatePregnancyCalc({ dueDate: inputDueDate });
    } else if (inputWeek !== pregnancyWeek) {
      updatePregnancyCalc({ week: inputWeek });
    }
    setIsEditingCalc(false);
  };

  const handleWeekSelect = (w: number) => {
    setSelectedWeek(w);
    setCustomWeekNote(weekNotes[w] || '');
  };

  const handleSaveNote = () => {
    saveWeekNote(selectedWeek, customWeekNote);
  };

  const handleAddPlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanTitle.trim()) return;
    addCalendarPlan({
      title: newPlanTitle.trim(),
      date: newPlanDate,
      time: newPlanTime,
      category: newPlanCategory,
      isCompleted: false,
      note: newPlanNote.trim() || undefined,
    });
    setNewPlanTitle('');
    setNewPlanNote('');
    setShowAddPlan(false);
  };

  const filteredPlans = calendarPlans.filter((p) =>
    selectedCategory === 'all' ? true : p.category === selectedCategory
  );

  const categoriesList: { id: CalendarPlanCategory | 'all'; label: string; icon: string; color: string }[] = [
    { id: 'all', label: language === 'kk' ? 'Барлығы' : 'Все', icon: '✨', color: 'bg-slate-100 text-slate-700' },
    { id: 'appointment', label: language === 'kk' ? 'Қабылдаулар' : 'Приемы', icon: '🩺', color: 'bg-rose-100 text-rose-800' },
    { id: 'nutrition', label: language === 'kk' ? 'Тамақтану' : 'Питание', icon: '🥗', color: 'bg-emerald-100 text-emerald-800' },
    { id: 'rest', label: language === 'kk' ? 'Демалыс' : 'Отдых', icon: '🧘‍♀️', color: 'bg-blue-100 text-blue-800' },
    { id: 'personal', label: language === 'kk' ? 'Жеке тапсырмалар' : 'Личные', icon: '📝', color: 'bg-purple-100 text-purple-800' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* 1. Pregnancy Calculator & Countdown Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-xs transition-all relative overflow-hidden ${
          isPink
            ? 'bg-linear-to-br from-rose-50/90 via-pink-50/60 to-amber-50/50 border-rose-150'
            : 'bg-linear-to-br from-sky-50/90 via-indigo-50/60 to-blue-50/50 border-sky-150'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl">🌸</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                {language === 'kk' ? 'Жүктілік күнтізбесі мен калькуляторы' : 'Календарь беременности и калькулятор'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {language === 'kk'
                ? 'Аптаңызды немесе дәрігер белгілеген болжамды босану күнін енгізіп, дамуды бақылаңыз.'
                : 'Укажите текущую неделю или дату ПДР, чтобы рассчитать срок и оставшееся время.'}
            </p>
          </div>

          {/* Countdown & Trimester Badges */}
          <div className="flex items-center gap-3">
            <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200 text-center min-w-24 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Қазіргі апта</p>
              <p className="text-xl font-extrabold text-slate-800">{pregnancyWeek}</p>
              <span className="text-[10px] font-bold text-rose-600">
                {pregnancyWeek <= 13 ? '1-триместр' : pregnancyWeek <= 27 ? '2-триместр' : '3-триместр'}
              </span>
            </div>

            <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200 text-center min-w-28 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Босануға дейін</p>
              <p className="text-xl font-extrabold text-slate-800">{diffDays} күн</p>
              <span className="text-[10px] font-bold text-slate-500">~{weeksRemaining} апта қалды</span>
            </div>

            <button
              onClick={() => setIsEditingCalc(!isEditingCalc)}
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 transition-all text-xs font-bold text-slate-700 shadow-2xs flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">{language === 'kk' ? 'Өзгерту' : 'Изменить'}</span>
            </button>
          </div>
        </div>

        {/* Editing Drawer / Box */}
        {isEditingCalc && (
          <form
            onSubmit={handleSaveCalc}
            className="mt-6 pt-4 border-t border-slate-200/80 bg-white/80 p-4 rounded-2xl space-y-4 animate-in fade-in"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Жүктілік аптасы (1 - 42):' : 'Неделя беременности (1 - 42):'}
                </label>
                <input
                  type="number"
                  min="1"
                  max="42"
                  value={inputWeek}
                  onChange={(e) => setInputWeek(parseInt(e.target.value, 10) || 1)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Болжамды босану күні (ПДР):' : 'Предполагаемая дата родов (ПДР):'}
                </label>
                <input
                  type="date"
                  value={inputDueDate}
                  onChange={(e) => setInputDueDate(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-bold"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditingCalc(false)}
                className="px-3 py-1.5 rounded-xl text-xs text-slate-500 hover:bg-slate-100 font-bold"
              >
                {language === 'kk' ? 'Болдырмау' : 'Отмена'}
              </button>
              <button
                type="submit"
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white shadow-xs cursor-pointer ${
                  isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                }`}
              >
                {language === 'kk' ? 'Сақтау және қайта есептеу' : 'Сохранить и пересчитать'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* 2. Interactive 40-Week Timeline Slider & Inspector */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
              <span>🗓️</span>
              <span>{language === 'kk' ? '40-апталық интерактивті жол картасы' : 'Интерактивная карта 40 недель'}</span>
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'kk'
                ? 'Кез келген аптаны басып, сәби дамуы, дене өзгерістері және дәрігерлік тексерулермен танысыңыз.'
                : 'Нажмите на любую неделю, чтобы узнать о развитии малыша и обследованиях.'}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 self-start">
            Таңдалған: {selectedWeek}-апта
          </span>
        </div>

        {/* 40-Week horizontal selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {Array.from({ length: 40 }, (_, i) => i + 1).map((w) => {
            const isCurrent = w === pregnancyWeek;
            const isSelected = w === selectedWeek;
            const isPast = w < pregnancyWeek;

            return (
              <button
                key={w}
                onClick={() => handleWeekSelect(w)}
                className={`min-w-10 h-12 rounded-2xl flex flex-col items-center justify-center transition-all shrink-0 cursor-pointer text-xs font-bold ${
                  isSelected
                    ? isPink
                      ? 'bg-rose-500 text-white shadow-sm ring-2 ring-rose-300 scale-105'
                      : 'bg-sky-500 text-white shadow-sm ring-2 ring-sky-300 scale-105'
                    : isCurrent
                    ? 'bg-amber-100 text-amber-900 border-2 border-amber-400'
                    : isPast
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                <span className="text-[10px] opacity-75">апта</span>
                <span>{w}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Week Inspector Detail Card */}
        <div
          className={`p-6 rounded-3xl border transition-all space-y-5 ${
            isPink
              ? 'bg-rose-50/50 border-rose-200/80'
              : 'bg-sky-50/50 border-sky-200/80'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/60">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">👶</span>
                <h4 className="text-base font-extrabold text-slate-800">
                  {selectedWeek}-апта: {weekInfo.babyFruit}
                </h4>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Салмағы: {weekInfo.babyWeight} • Ұзындығы: {weekInfo.babyLength} • {weekInfo.trimester}-триместр
              </p>
            </div>
            {selectedWeek === pregnancyWeek && (
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300 self-start">
                Қазіргі жүктілік аптасы 🌷
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Baby Development */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-1.5 shadow-2xs">
              <h5 className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
                <span>🌟</span>
                <span>{language === 'kk' ? 'Сәбидің дамуы:' : 'Развитие малыша:'}</span>
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {weekInfo.babyDevelopment}
              </p>
            </div>

            {/* Maternal Changes */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-1.5 shadow-2xs">
              <h5 className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
                <span>🌷</span>
                <span>{language === 'kk' ? 'Әйел ағзасындағы өзгерістер:' : 'Ощущения мамы:'}</span>
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {weekInfo.maternalChanges}
              </p>
            </div>
          </div>

          {/* Medical checks for this week */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 shadow-2xs">
            <h5 className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
              <span>🩺</span>
              <span>{language === 'kk' ? 'Дәрігер белгілеген қабылдаулар мен тексерулер:' : 'Рекомендуемые осмотры и скрининги:'}</span>
            </h5>
            <div className="flex flex-wrap gap-2">
              {weekInfo.medicalChecks.map((checkItem, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1 rounded-xl"
                >
                  ✓ {checkItem}
                </span>
              ))}
            </div>
          </div>

          {/* Mother's Personal Note for this week */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 shadow-2xs">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
                <span>📝</span>
                <span>{language === 'kk' ? `${selectedWeek}-аптаға арналған жеке жазбам:` : `Моя личная заметка на ${selectedWeek}-ю неделю:`}</span>
              </h5>
              <button
                onClick={handleSaveNote}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{language === 'kk' ? 'Сақтау' : 'Сохранить'}</span>
              </button>
            </div>
            <textarea
              rows={2}
              value={customWeekNote}
              onChange={(e) => setCustomWeekNote(e.target.value)}
              placeholder={
                language === 'kk'
                  ? 'Осы аптадағы ерекше сәттер, сезімдер немесе еске салатын жайттар...'
                  : 'Особые моменты, ощущения или напоминания на эту неделю...'
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
            />
          </div>
        </div>
      </div>

      {/* 3. Detailed Calendar Events Grid & Plan Management */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />
              <span>{language === 'kk' ? 'Күнтізбе жоспарлары мен іс-шаралар' : 'Планы и события календаря'}</span>
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'kk'
                ? 'Қабылдау, тамақтану, демалыс және жеке тапсырмалар айқын бөлінген.'
                : 'Четкое разделение приемов, питания, отдыха и личных дел.'}
            </p>
          </div>

          <button
            onClick={() => setShowAddPlan(true)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold text-white shadow-xs flex items-center gap-1.5 transition-all hover:scale-102 cursor-pointer self-start ${
              isPink
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'kk' ? 'Жаңа жоспар қосу' : 'Добавить событие'}</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? isPink
                    ? 'bg-rose-500 text-white shadow-2xs'
                    : 'bg-sky-500 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Plans List */}
        <div className="space-y-3">
          {filteredPlans.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400 italic">
              {language === 'kk' ? 'Бұл санатта әзірге жоспарлар жоқ' : 'В этой категории пока нет событий'}
            </div>
          ) : (
            filteredPlans.map((plan) => {
              const isApp = plan.category === 'appointment';
              const isNutr = plan.category === 'nutrition';
              const isRest = plan.category === 'rest';

              return (
                <div
                  key={plan.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    plan.isCompleted
                      ? 'bg-slate-50/80 border-slate-200 text-slate-400'
                      : isApp
                      ? 'bg-rose-50/60 border-rose-200/90 text-rose-950'
                      : isNutr
                      ? 'bg-emerald-50/60 border-emerald-200/90 text-emerald-950'
                      : isRest
                      ? 'bg-blue-50/60 border-blue-200/90 text-blue-950'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleCalendarPlanCompleted(plan.id)}
                      className={`w-5 h-5 rounded-lg border mt-0.5 flex items-center justify-center shrink-0 cursor-pointer ${
                        plan.isCompleted
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white hover:border-slate-400'
                      }`}
                    >
                      {plan.isCompleted && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold ${
                            plan.isCompleted ? 'line-through opacity-70' : ''
                          }`}
                        >
                          {plan.title}
                        </span>
                        {plan.doctorApproved && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-2xs">
                            Дәрігер белгілеген
                          </span>
                        )}
                      </div>

                      {plan.note && (
                        <p className="text-[11px] opacity-75 mt-0.5">{plan.note}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-100">
                    <div className="text-right text-[11px] font-bold text-slate-600">
                      <span>{plan.date}</span> • <span>{plan.time}</span>
                    </div>

                    <button
                      onClick={() => deleteCalendarPlan(plan.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Өшіру"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* MODAL: Add New Calendar Plan */}
      {showAddPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-800">
                {language === 'kk' ? 'Күнтізбеге жоспар қосу' : 'Добавить событие в календарь'}
              </h3>
              <button
                onClick={() => setShowAddPlan(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddPlanSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Санаты:' : 'Категория:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'appointment' as const, label: 'Қабылдау 🩺' },
                    { id: 'nutrition' as const, label: 'Тамақтану 🥗' },
                    { id: 'rest' as const, label: 'Демалыс 🧘‍♀️' },
                    { id: 'personal' as const, label: 'Жеке тапсырма 📝' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setNewPlanCategory(cat.id)}
                      className={`p-2 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                        newPlanCategory === cat.id
                          ? isPink
                            ? 'bg-rose-100 border-rose-400 text-rose-900'
                            : 'bg-sky-100 border-sky-400 text-sky-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Атауы:' : 'Название:'}
                </label>
                <input
                  type="text"
                  required
                  value={newPlanTitle}
                  onChange={(e) => setNewPlanTitle(e.target.value)}
                  placeholder={
                    language === 'kk'
                      ? 'Мысалы: УДЗ қабылдауы немесе серуендеу'
                      : 'Например: Визит к врачу или прогулка'
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {language === 'kk' ? 'Күні:' : 'Дата:'}
                  </label>
                  <input
                    type="date"
                    required
                    value={newPlanDate}
                    onChange={(e) => setNewPlanDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {language === 'kk' ? 'Уақыты:' : 'Время:'}
                  </label>
                  <input
                    type="time"
                    required
                    value={newPlanTime}
                    onChange={(e) => setNewPlanTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Қосымша ескертпе:' : 'Заметка:'}
                </label>
                <textarea
                  rows={2}
                  value={newPlanNote}
                  onChange={(e) => setNewPlanNote(e.target.value)}
                  placeholder="Еске түсіретін жайттар..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddPlan(false)}
                  className="px-3 py-2 rounded-xl text-slate-500 font-bold hover:bg-slate-100"
                >
                  {language === 'kk' ? 'Болдырмау' : 'Отмена'}
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-white font-bold shadow-xs cursor-pointer ${
                    isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  {language === 'kk' ? 'Күнтізбеге қосу' : 'Добавить в календарь'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
