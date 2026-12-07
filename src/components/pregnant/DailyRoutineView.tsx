import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  Plus,
  Moon,
  Sun,
  Utensils,
  Activity,
  Heart,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  Edit2,
  Trash2,
  Coffee,
  Bed,
} from 'lucide-react';
import { DailyScheduleCard, ScheduleCardType, DietaryRestriction } from '../../types';

export const DailyRoutineView: React.FC = () => {
  const {
    dailySchedule,
    toggleScheduleCompleted,
    updateScheduleTime,
    toggleScheduleReminder,
    addScheduleCard,
    foodDiary,
    addFoodDiaryItem,
    dietaryRestrictions,
    addDietaryRestriction,
    removeDietaryRestriction,
    sleepRecords,
    addSleepRecord,
    audioTracks,
    playTrack,
    theme,
    language,
    showToast,
  } = useApp();

  const isPink = theme === 'pink';

  // Sub-tab selection: 'routine' | 'nutrition' | 'sleep'
  const [activeSubTab, setActiveSubTab] = useState<'routine' | 'nutrition' | 'sleep'>('routine');

  // Time editing modal or state
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [tempTime, setTempTime] = useState('');

  // Add custom card modal
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardTime, setNewCardTime] = useState('11:00');
  const [newCardType, setNewCardType] = useState<ScheduleCardType>('personal');
  const [newCardHint, setNewCardHint] = useState('');

  // Food diary entry form
  const [foodMealType, setFoodMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('snack');
  const [foodMealName, setFoodMealName] = useState('');
  const [foodNotes, setFoodNotes] = useState('');

  // New restriction form
  const [newRestrictionName, setNewRestrictionName] = useState('');
  const [newRestrictionType, setNewRestrictionType] = useState<DietaryRestriction['type']>('personal_preference');
  const [newRestrictionNotes, setNewRestrictionNotes] = useState('');

  // Sleep entry form
  const [bedtimeInput, setBedtimeInput] = useState('22:30');
  const [wakeTimeInput, setWakeTimeInput] = useState('07:30');
  const [sleepQuality, setSleepQuality] = useState<'good' | 'normal' | 'interrupted'>('good');

  // AI draft routine preferences
  const [prefWakeTime, setPrefWakeTime] = useState('08:00');
  const [prefSleepTime, setPrefSleepTime] = useState('22:30');
  const [isGeneratingAiDraft, setIsGeneratingAiDraft] = useState(false);

  const handleOpenTimeEdit = (card: DailyScheduleCard) => {
    setEditingCardId(card.id);
    setTempTime(card.time);
  };

  const handleSaveTimeEdit = (id: string) => {
    if (tempTime) {
      updateScheduleTime(id, tempTime);
    }
    setEditingCardId(null);
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardTitle.trim()) return;
    addScheduleCard({
      title: newCardTitle.trim(),
      time: newCardTime,
      type: newCardType,
      reminderEnabled: true,
      isCompleted: false,
      hint: newCardHint.trim() || undefined,
    });
    setNewCardTitle('');
    setNewCardHint('');
    setShowAddCardModal(false);
  };

  const handleAddFoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodMealName.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = now.toISOString().split('T')[0];

    addFoodDiaryItem({
      date: dateStr,
      time: timeStr,
      mealType: foodMealType,
      mealName: foodMealName.trim(),
      notes: foodNotes.trim() || undefined,
    });
    setFoodMealName('');
    setFoodNotes('');
  };

  const handleAddRestrictionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRestrictionName.trim()) return;
    addDietaryRestriction({
      name: newRestrictionName.trim(),
      type: newRestrictionType,
      notes: newRestrictionNotes.trim() || undefined,
    });
    setNewRestrictionName('');
    setNewRestrictionNotes('');
  };

  const handleAddSleepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const [bH, bM] = bedtimeInput.split(':').map(Number);
    const [wH, wM] = wakeTimeInput.split(':').map(Number);
    let diff = (wH + wM / 60) - (bH + bM / 60);
    if (diff < 0) diff += 24;

    const dateStr = new Date().toISOString().split('T')[0];
    addSleepRecord({
      date: dateStr,
      bedtime: bedtimeInput,
      wakeTime: wakeTimeInput,
      totalHours: Math.round(diff * 10) / 10,
      quality: sleepQuality,
    });
  };

  // AI Schedule Draft Generator
  const handleGenerateAiSchedule = () => {
    setIsGeneratingAiDraft(true);
    setTimeout(() => {
      // Re-time the main schedule based on user's wake time
      const [wH] = prefWakeTime.split(':').map(Number);
      const bTime = `${String(wH).padStart(2, '0')}:30`;
      const lTime = `${String((wH + 4) % 24).padStart(2, '0')}:30`;
      const sTime = `${String((wH + 8) % 24).padStart(2, '0')}:00`;
      const dTime = `${String((wH + 11) % 24).padStart(2, '0')}:30`;

      // Update existing main cards
      dailySchedule.forEach((c) => {
        if (c.type === 'breakfast') updateScheduleTime(c.id, bTime);
        if (c.type === 'lunch') updateScheduleTime(c.id, lTime);
        if (c.type === 'snack') updateScheduleTime(c.id, sTime);
        if (c.type === 'dinner') updateScheduleTime(c.id, dTime);
      });

      setIsGeneratingAiDraft(false);
      showToast(
        language === 'kk'
          ? 'AI күн тәртібінің уақыттарын ояну уақытыңызға қарай үйлестірді ✨'
          : 'ИИ адаптировал время распорядка дня под ваш подъем ✨'
      );
    }, 600);
  };

  // Calculate completion percentage
  const completedCount = dailySchedule.filter((c) => c.isCompleted).length;
  const totalCount = dailySchedule.length;
  const percentDone = Math.round((completedCount / (totalCount || 1)) * 100);

  const getCardIcon = (type: ScheduleCardType) => {
    switch (type) {
      case 'breakfast':
        return '🍳';
      case 'lunch':
        return '🥗';
      case 'dinner':
        return '🍲';
      case 'snack':
        return '🍏';
      case 'rest':
        return '🧘‍♀️';
      case 'bedtime_prep':
        return '🌙';
      case 'activity':
        return '🚶‍♀️';
      default:
        return '📋';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-xs transition-all relative overflow-hidden ${
          isPink
            ? 'bg-linear-to-br from-rose-50/90 via-pink-50/60 to-orange-50/50 border-rose-150'
            : 'bg-linear-to-br from-sky-50/90 via-indigo-50/60 to-blue-50/50 border-sky-150'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl">🌸</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                {language === 'kk' ? '«Менің күнім» — Жеке күн тәртібі' : '«Мой день» — Личный распорядок'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium max-w-xl">
              {language === 'kk'
                ? 'Ояну, тамақтану, серуендеу және демалыс уақытын өз қалауыңызша реттеп, күнді жайлы өткізіңіз.'
                : 'Настройте комфортный ритм дня для себя и малыша.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Progress pill */}
            <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200 text-center min-w-28 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Бүгінгі барыс</p>
              <p className="text-xl font-extrabold text-slate-800">{percentDone}%</p>
              <span className="text-[10px] font-bold text-emerald-600">
                {completedCount} / {totalCount} орындалды
              </span>
            </div>

            <button
              onClick={() => setShowAddCardModal(true)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold text-white shadow-xs flex items-center gap-1.5 transition-all hover:scale-102 cursor-pointer ${
                isPink
                  ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                  : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'kk' ? 'Карточка қосу' : 'Добавить'}</span>
            </button>
          </div>
        </div>

        {/* Supportive, Anti-Guilt Encouragement Notice */}
        <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-2 text-xs text-rose-800 font-medium">
          <Heart className="w-4 h-4 text-rose-500 shrink-0" />
          <span>
            {language === 'kk'
              ? 'Еске салу: Егер кейбір тапсырмалар орындалмаса, өзіңізге қысым түсірмеңіз. Жүктілік кезінде бастысы — тыныштық пен сәбиіңіздің жайлылығы 🌸'
              : 'Главное — это ваше спокойствие и комфорт малыша. Не переживайте из-за пропущенных пунктов 🌸'}
          </span>
        </div>
      </div>

      {/* Sub Tabs: 1. Күн тәртібі (Routine), 2. Тамақтану күнделігі (Nutrition), 3. Ұйқы сапасы (Sleep) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
        {[
          { id: 'routine' as const, label: language === 'kk' ? 'Күн тәртібі карточкалары' : 'Распорядок дня', icon: Clock },
          { id: 'nutrition' as const, label: language === 'kk' ? 'Тамақтану және шектеулер' : 'Питание и ограничения', icon: Utensils },
          { id: 'sleep' as const, label: language === 'kk' ? 'Ұйқы күнделігі және талдау' : 'Трекер сна', icon: Moon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? isPink
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'bg-sky-500 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. SUB-TAB: ROUTINE CARDS */}
      {activeSubTab === 'routine' && (
        <div className="space-y-6">
          {/* AI Schedule Draft Quick Bar */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-2xs ${
                  isPink ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
                }`}
              >
                ✨
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-800">
                  {language === 'kk' ? 'AI күн тәртібінің жобасын ұсыну' : 'ИИ подбор оптимального ритма дня'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'kk'
                    ? 'Ояну және ұйқы уақытыңызды енгізіңіз. AI тамақтану мен демалыс аралығын үйлестіреді.'
                    : 'Укажите время подъема и сна для равномерного распределения приемов пищи и отдыха.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 text-xs bg-slate-50 p-2 rounded-xl border border-slate-200">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <input
                  type="time"
                  value={prefWakeTime}
                  onChange={(e) => setPrefWakeTime(e.target.value)}
                  className="bg-transparent font-bold text-slate-800 focus:outline-none"
                />
              </div>

              <button
                onClick={handleGenerateAiSchedule}
                disabled={isGeneratingAiDraft}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-2xs flex items-center gap-1.5 cursor-pointer ${
                  isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isGeneratingAiDraft ? 'Үйлестіруде...' : (language === 'kk' ? 'Үйлестіру' : 'Подобрать')}</span>
              </button>
            </div>
          </div>

          {/* Schedule Cards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailySchedule.map((card) => {
              const icon = getCardIcon(card.type);
              const isEditing = editingCardId === card.id;

              return (
                <div
                  key={card.id}
                  className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-3 ${
                    card.isCompleted
                      ? 'bg-emerald-50/50 border-emerald-200/80 text-emerald-950'
                      : 'bg-white border-slate-200/80 shadow-xs hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{icon}</span>
                        <div>
                          <h4
                            className={`font-extrabold text-sm ${
                              card.isCompleted ? 'line-through opacity-70' : 'text-slate-800'
                            }`}
                          >
                            {card.title}
                          </h4>
                          {card.hint && (
                            <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                              {card.hint}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Reminder Switch */}
                      <button
                        onClick={() => toggleScheduleReminder(card.id)}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                          card.reminderEnabled
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-slate-50 border-slate-200 text-slate-300'
                        }`}
                        title={card.reminderEnabled ? 'Еске салу қосулы' : 'Еске салу өшірулі'}
                      >
                        {card.reminderEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                      </button>
                    </div>

                    {card.doctorApprovedNote && (
                      <div className="p-2.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Дәрігер мақұлдаған:</span> {card.doctorApprovedNote}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Row: Time and Completed Button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    {/* Time & Edit */}
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="time"
                          value={tempTime}
                          onChange={(e) => setTempTime(e.target.value)}
                          className="bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold"
                        />
                        <button
                          onClick={() => handleSaveTimeEdit(card.id)}
                          className="px-2 py-1 rounded-lg bg-emerald-600 text-white font-bold"
                        >
                          ✓
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleOpenTimeEdit(card)}
                        className="flex items-center gap-1 font-extrabold text-slate-700 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 rounded-xl border border-slate-200 cursor-pointer"
                        title="Уақытты өзгерту"
                      >
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{card.time}</span>
                        <Edit2 className="w-3 h-3 text-slate-400 ml-0.5" />
                      </button>
                    )}

                    {/* Quick Relax Audio Button for Rest/Bedtime tasks */}
                    {(card.type === 'rest' || card.type === 'bedtime_prep') && (
                      <button
                        onClick={() => {
                          const track = audioTracks.find((t) => t.category === (card.type === 'bedtime_prep' ? 'sleep' : 'rest')) || audioTracks[0];
                          if (track) {
                            playTrack(track);
                            showToast(language === 'kk' ? `«${track.title}» әуені қосылды 🌙` : `Включен трек «${track.title}» 🌙`);
                          }
                        }}
                        className="flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-1 rounded-xl transition-all cursor-pointer"
                        title="Тыныштық әлемі әуенін қосу"
                      >
                        <Moon className="w-3 h-3 text-purple-600" />
                        <span>{language === 'kk' ? 'Тыныштық әуені' : 'Звук отдыха'}</span>
                      </button>
                    )}

                    {/* "Орындадым" toggle */}
                    <button
                      onClick={() => toggleScheduleCompleted(card.id)}
                      className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        card.isCompleted
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{card.isCompleted ? (language === 'kk' ? 'Орындалды ✓' : 'Выполнено ✓') : (language === 'kk' ? 'Орындадым' : 'Выполнить')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. SUB-TAB: NUTRITION & RESTRICTIONS */}
      {activeSubTab === 'nutrition' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Food Diary Form & Entries (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-base text-slate-800">
                    {language === 'kk' ? 'Тағам күнделігі' : 'Дневник питания'}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  {foodDiary.length} жазба
                </span>
              </div>

              {/* Add Meal Form */}
              <form onSubmit={handleAddFoodSubmit} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'breakfast' as const, label: 'Таңғы ас 🍳' },
                    { id: 'lunch' as const, label: 'Түскі ас 🥗' },
                    { id: 'snack' as const, label: 'Жеңіл ас 🍏' },
                    { id: 'dinner' as const, label: 'Кешкі ас 🍲' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFoodMealType(m.id)}
                      className={`p-2 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                        foodMealType === m.id
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {language === 'kk' ? 'Не жедіңіз?' : 'Что вы съели?'}:
                  </label>
                  <input
                    type="text"
                    required
                    value={foodMealName}
                    onChange={(e) => setFoodMealName(e.target.value)}
                    placeholder={
                      language === 'kk'
                        ? 'Мысалы: Сүзбе, құрма, табиғи йогурт'
                        : 'Например: Творог, финики, натуральный йогурт'
                    }
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {language === 'kk' ? 'Сезімдер мен ескертулер:' : 'Ощущения после еды:'}
                  </label>
                  <input
                    type="text"
                    value={foodNotes}
                    onChange={(e) => setFoodNotes(e.target.value)}
                    placeholder="Асқазан жайлы, жеңілдік..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer shadow-2xs"
                  >
                    + {language === 'kk' ? 'Күнделікке қосу' : 'Добавить запись'}
                  </button>
                </div>
              </form>

              {/* Meal Records List */}
              <div className="space-y-2.5">
                {foodDiary.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-800">{entry.mealName}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {entry.mealType === 'breakfast'
                            ? 'Таңғы ас'
                            : entry.mealType === 'lunch'
                            ? 'Түскі ас'
                            : entry.mealType === 'snack'
                            ? 'Жеңіл ас'
                            : 'Кешкі ас'}
                        </span>
                      </div>
                      {entry.notes && (
                        <p className="text-[11px] text-slate-500 mt-1 italic">{entry.notes}</p>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {entry.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Allergies & Dietary Restrictions (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <h3 className="font-extrabold text-base text-slate-800">
                    {language === 'kk' ? 'Аллергия және шектеулер' : 'Аллергии и ограничения'}
                  </h3>
                </div>
              </div>

              {/* Safety notice */}
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {language === 'kk'
                  ? 'AI өздігінен емдік диета немесе калория тағайындамайды. Мұнда жеке аллергиялар мен дәрігердің тікелей нұсқаулары сақталады.'
                  : 'ИИ не назначает диет и калоража. Здесь фиксируются индивидуальные аллергии и назначения врача.'}
              </p>

              {/* Restrictions list */}
              <div className="space-y-2">
                {dietaryRestrictions.map((res) => (
                  <div
                    key={res.id}
                    className="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex items-start justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{res.name}</span>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            res.type === 'doctor_restriction'
                              ? 'bg-rose-100 text-rose-800'
                              : res.type === 'allergy'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {res.type === 'doctor_restriction'
                            ? 'Дәрігер нұсқауы'
                            : res.type === 'allergy'
                            ? 'Аллергия'
                            : 'Жеке талғам'}
                        </span>
                      </div>
                      {res.notes && (
                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{res.notes}</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeDietaryRestriction(res.id)}
                      className="text-slate-300 hover:text-rose-600 transition-colors p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add restriction form */}
              <form onSubmit={handleAddRestrictionSubmit} className="pt-3 border-t border-slate-100 space-y-2.5 text-xs">
                <input
                  type="text"
                  required
                  value={newRestrictionName}
                  onChange={(e) => setNewRestrictionName(e.target.value)}
                  placeholder={
                    language === 'kk'
                      ? 'Мысалы: Цитрус аллергиясы немесе майлы тағам'
                      : 'Например: Аллергия на цитрусовые'
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
                <select
                  value={newRestrictionType}
                  onChange={(e) => setNewRestrictionType(e.target.value as DietaryRestriction['type'])}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs text-slate-800"
                >
                  <option value="personal_preference">Жеке талғам</option>
                  <option value="allergy">Аллергиялық реакция</option>
                  <option value="doctor_restriction">Дәрігер нұсқаған шектеу</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold cursor-pointer"
                >
                  + {language === 'kk' ? 'Шектеуді сақтау' : 'Добавить ограничение'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 3. SUB-TAB: SLEEP LOG & WEEKLY VISUALIZATION */}
      {activeSubTab === 'sleep' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Log Sleep Form (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Moon className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-extrabold text-base text-slate-800">
                    {language === 'kk' ? 'Түнгі ұйқыны жазу' : 'Запись ночного сна'}
                  </h3>
                </div>

                <form onSubmit={handleAddSleepSubmit} className="space-y-3.5 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Ұйықтаған уақыт:</label>
                      <input
                        type="time"
                        value={bedtimeInput}
                        onChange={(e) => setBedtimeInput(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Оянған уақыт:</label>
                      <input
                        type="time"
                        value={wakeTimeInput}
                        onChange={(e) => setWakeTimeInput(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Ұйқы сапасы:</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'good' as const, label: 'Жақсы 🌸' },
                        { id: 'normal' as const, label: 'Орташа 😴' },
                        { id: 'interrupted' as const, label: 'Үзік-үзік 🥺' },
                      ].map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setSleepQuality(q.id)}
                          className={`p-2 rounded-xl border text-center font-bold cursor-pointer transition-colors ${
                            sleepQuality === q.id
                              ? 'bg-indigo-100 border-indigo-400 text-indigo-900'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer shadow-2xs"
                  >
                    + {language === 'kk' ? 'Ұйқыны тіркеу' : 'Сохранить сон'}
                  </button>
                </form>

                {/* Medical notice */}
                <p className="text-[10px] text-slate-400 italic leading-relaxed">
                  {language === 'kk'
                    ? 'Ескерту: Ұйқы деректері күнделікті сергектікті бақылауға арналған және медициналық диагноз қою үшін қолданылмайды.'
                    : 'Данные о сне служат для самочувствия и не используются для постановки диагнозов.'}
                </p>
              </div>
            </div>

            {/* Right: 7-Day Sleep Visualization Chart (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
                    <span>📊</span>
                    <span>{language === 'kk' ? 'Апталық ұйқы динамикасы (соңғы 7 күн)' : 'Динамика сна за неделю'}</span>
                  </h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Орташа: 8.1 сағат
                  </span>
                </div>

                {/* Bar chart representation */}
                <div className="grid grid-cols-7 gap-2 h-44 items-end pt-4 pb-2 border-b border-slate-100">
                  {sleepRecords.slice(-7).map((rec, i) => {
                    const heightPercent = Math.min(100, Math.round((rec.totalHours / 11) * 100));

                    return (
                      <div key={rec.id} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                        <span className="text-[10px] font-extrabold text-slate-600 group-hover:text-indigo-600">
                          {rec.totalHours}с
                        </span>
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full rounded-xl transition-all shadow-2xs ${
                            rec.totalHours >= 8
                              ? 'bg-linear-to-t from-indigo-500 to-indigo-400 group-hover:from-indigo-600'
                              : 'bg-linear-to-t from-amber-400 to-amber-300'
                          }`}
                        />
                        <span className="text-[10px] text-slate-400 whitespace-nowrap mt-1">
                          {rec.date.slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                    <span>8+ сағат (Толық демалыс)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span>&lt; 8 сағат (Күндізгі тынығу ұсынылады)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add Custom Schedule Card */}
      {showAddCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-800">
              {language === 'kk' ? 'Күн тәртібіне жаңа карточка қосу' : 'Добавить пункт в распорядок'}
            </h3>

            <form onSubmit={handleAddCardSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Түрі:' : 'Тип:'}
                </label>
                <select
                  value={newCardType}
                  onChange={(e) => setNewCardType(e.target.value as ScheduleCardType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                >
                  <option value="snack">Жеңіл ас (Перекус) 🍏</option>
                  <option value="rest">Демалыс (Отдых) 🧘‍♀️</option>
                  <option value="activity">Белсенділік / Серуен 🚶‍♀️</option>
                  <option value="personal">Жеке тапсырма 📋</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Атауы:' : 'Название:'}
                </label>
                <input
                  type="text"
                  required
                  value={newCardTitle}
                  onChange={(e) => setNewCardTitle(e.target.value)}
                  placeholder={
                    language === 'kk'
                      ? 'Мысалы: Жеміс шырыны мен тынығу'
                      : 'Например: Свежий сок и отдых'
                  }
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
                  value={newCardTime}
                  onChange={(e) => setNewCardTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Қысқаша кеңес:' : 'Подсказка:'}
                </label>
                <input
                  type="text"
                  value={newCardHint}
                  onChange={(e) => setNewCardHint(e.target.value)}
                  placeholder="Тыныш күйде демалу..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddCardModal(false)}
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
                  {language === 'kk' ? 'Қосу' : 'Добавить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
