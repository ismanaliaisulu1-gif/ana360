import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Heart,
  Video,
  MessageCircle,
  Users,
  ShieldCheck,
  Calendar,
  Clock,
  CheckCircle2,
  PhoneCall,
  ChevronRight,
  Info,
  BookOpen,
  ArrowRight,
  UserCheck,
  Stethoscope,
  Smile,
  AlertTriangle,
} from 'lucide-react';
import { Psychologist } from '../../types';

export const PsychologistSection: React.FC = () => {
  const {
    psychologists,
    psychologistConsultations,
    bookPsychologistConsultation,
    addPsychologistHomeworkToRoutine,
    theme,
    language,
    showToast,
  } = useApp();

  const isPink = theme === 'pink';

  // Booking Modal State
  const [selectedPsychologist, setSelectedPsychologist] = useState<Psychologist | null>(null);
  const [bookingType, setBookingType] = useState<'individual' | 'couple'>('individual');
  const [consultationType, setConsultationType] = useState<'video' | 'chat'>('video');
  const [selectedSlot, setSelectedSlot] = useState<{ date: string; time: string } | null>(null);
  const [topicNote, setTopicNote] = useState('');
  const [isSharedWithHusband, setIsSharedWithHusband] = useState(false);

  // AI Question Preparation Helper State
  const [isAiHelperOpen, setIsAiHelperOpen] = useState(false);
  const [userFeelingInput, setUserFeelingInput] = useState('');
  const [generatedQuestions, setGeneratedQuestions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Active PRO Sub-view or Tab
  const [activeProCard, setActiveProCard] = useState<'doctor' | 'psychologist'>('psychologist');

  // Filter or selected category
  const commonTopics = [
    { id: 'anxiety', label: language === 'kk' ? 'Жүктіліктегі уайым мен үрей' : 'Тревога и страхи', emoji: '🌿' },
    { id: 'body', label: language === 'kk' ? 'Дене өзгерістерін қабылдау' : 'Принятие изменений тела', emoji: '🌸' },
    { id: 'birth', label: language === 'kk' ? 'Босану алдындағы қорқыныш' : 'Страх перед родами', emoji: '🤱' },
    { id: 'family', label: language === 'kk' ? 'Отбасылық қарым-қатынас' : 'Отношения в семье', emoji: '🕊️' },
    { id: 'mood', label: language === 'kk' ? 'Көңіл күйдің құбылмалылығы' : 'Перепады настроения', emoji: '✨' },
  ];

  // Helper to open booking with a chosen psychologist
  const handleOpenBooking = (p: Psychologist) => {
    setSelectedPsychologist(p);
    if (p.availableSlots.length > 0) {
      setSelectedSlot({ date: p.availableSlots[0].date, time: p.availableSlots[0].time });
    }
  };

  // Submit booking
  const handleConfirmBooking = () => {
    if (!selectedPsychologist || !selectedSlot) return;

    bookPsychologistConsultation({
      psychologistId: selectedPsychologist.id,
      date: selectedSlot.date,
      time: selectedSlot.time,
      type: bookingType,
      consultationType: consultationType,
      topicNote: topicNote.trim() || (language === 'kk' ? 'Жүктілік кезеңіндегі психологиялық қолдау' : 'Психологическая поддержка при беременности'),
      isSharedWithHusband: bookingType === 'couple' ? true : isSharedWithHusband,
    });

    setSelectedPsychologist(null);
    setTopicNote('');
  };

  // Handle AI question generator
  const handleGenerateQuestions = () => {
    setIsGenerating(true);
    setTimeout(() => {
      if (language === 'kk') {
        setGeneratedQuestions([
          '«Босану жақындаған сайын үрей мен белгісіздік қорқынышын қалай жеңуге болады?»',
          '«Өзгеріп жатқан дене бітімім мен шаршағыштығымды кінә сезімінсіз қалай қабылдаймын?»',
          '«Күйеуім мен жақындарыма ішкі қорқыныштарымды дұрыс жеткізудің қандай жолдары бар?»',
          '«Көңіл күйім кенет құбылып кеткенде тынышталудың 3 нақты тәсілі қандай?»',
        ]);
      } else {
        setGeneratedQuestions([
          '«Как справиться с нарастающей тревогой и страхом неизвестности перед родами?»',
          '«Как экологично принять изменения тела и усталость без чувства вины?»',
          '«Как открыто поговорить с мужем о своих переживаниях и попросить поддержки?»',
          '«Какие экспресс-практики дыхания помогут при внезапном приступе волнения?»',
        ]);
      }
      setIsGenerating(false);
    }, 600);
  };

  const applyGeneratedQuestion = (q: string) => {
    const clean = q.replace(/^«|»$/g, '');
    setTopicNote((prev) => (prev ? `${prev}\n• ${clean}` : `• ${clean}`));
    showToast(language === 'kk' ? 'Сұрақ жазбаға қосылды!' : 'Вопрос добавлен к заметке!');
  };

  return (
    <div className="space-y-6">
      {/* 1. Warm Header Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 border shadow-xs transition-all ${
          isPink
            ? 'bg-linear-to-r from-rose-100/90 via-purple-50/70 to-pink-100/60 border-rose-200/80'
            : 'bg-linear-to-r from-indigo-100/90 via-sky-50/70 to-purple-100/60 border-indigo-200/80'
        }`}
      >
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-white/90 text-purple-700 shadow-2xs border border-purple-200/60">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>ANA 360 PRO • Қамқор кеңістік</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            {language === 'kk' ? 'Сезімдеріңді бөлісуге орын бар 🌷' : 'Место, где можно поделиться чувствами 🌷'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            {language === 'kk'
              ? 'Жүктілік — үлкен қуанышпен бірге уайым мен күйзеліс те әкелуі мүмкін. Біздің кәсіби перинаталды психологтар кез келген сұрағыңды түсіністікпен тыңдап, қолдауға дайын.'
              : 'Беременность может приносить как радость, так и волнения. Наши профессиональные перинатальные психологи выслушают с пониманием и бережно поддержат.'}
          </p>

          {/* Quick Common Topic Badges */}
          <div className="pt-2 flex flex-wrap gap-2">
            {commonTopics.map((top) => (
              <span
                key={top.id}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-white/80 text-slate-700 border border-slate-200/60 shadow-2xs"
              >
                <span>{top.emoji}</span>
                <span>{top.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. PRO: Two Distinct Cards (Required by Prompt) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card A: Дәрігермен кеңесу */}
        <div
          onClick={() => setActiveProCard('doctor')}
          className={`p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden ${
            activeProCard === 'doctor'
              ? isPink
                ? 'bg-white border-rose-300 ring-2 ring-rose-200 shadow-md'
                : 'bg-white border-sky-300 ring-2 ring-sky-200 shadow-md'
              : 'bg-white/80 border-slate-200/80 hover:bg-white shadow-xs'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center text-xl shadow-2xs">
              <Stethoscope className="w-6 h-6" />
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              {language === 'kk' ? 'Медициналық бақылау' : 'Мед. наблюдение'}
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-800 mb-1">
            {language === 'kk' ? 'Дәрігермен кеңесу' : 'Консультация с врачом'}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            {language === 'kk'
              ? 'Акушер-гинекологпен жедел чат, талдау қорытындыларын жедел бағалау және клиникалық рецепттерді нақтылау.'
              : 'Прямой чат с акушером-гинекологом, быстрая оценка анализов и уточнение назначений.'}
          </p>
          <div className="flex items-center text-xs font-bold text-teal-700 gap-1.5">
            <span>{language === 'kk' ? 'Кезексіз медициналық сұрақтар' : 'Медицинские вопросы без очередей'}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* Card B: Психологпен сөйлесу */}
        <div
          onClick={() => setActiveProCard('psychologist')}
          className={`p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden ${
            activeProCard === 'psychologist'
              ? isPink
                ? 'bg-white border-purple-300 ring-2 ring-purple-200 shadow-md'
                : 'bg-white border-indigo-300 ring-2 ring-indigo-200 shadow-md'
              : 'bg-white/80 border-slate-200/80 hover:bg-white shadow-xs'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl shadow-2xs">
              <Heart className="w-6 h-6 fill-purple-200" />
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
              {language === 'kk' ? 'Эмоциялық қауіпсіздік' : 'Эмоциональная безопасность'}
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-800 mb-1">
            {language === 'kk' ? 'Психологпен сөйлесу' : 'Беседа с психологом'}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            {language === 'kk'
              ? 'Перинаталды психологпен жеке немесе жұптық бейнекеңес. Уайымнан арылу, босануға психологиялық дайындық.'
              : 'Индивидуальные или парные консультации с перинатальным психологом. Снятие тревоги и страхов.'}
          </p>
          <div className="flex items-center text-xs font-bold text-purple-700 gap-1.5">
            <span>{language === 'kk' ? 'Мамандар тізімін қарау' : 'Посмотреть специалистов'}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* 3. My Scheduled Psychologist Sessions (If Any) */}
      {psychologistConsultations.length > 0 && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span>{language === 'kk' ? 'Жоспарланған кездесулерім' : 'Мои запланированные встречи'}</span>
            </h3>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-50 text-purple-700">
              {psychologistConsultations.length} {language === 'kk' ? 'сессия' : 'сессии'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {psychologistConsultations.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl border border-purple-100 bg-purple-50/40 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">{c.psychologistName}</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-purple-500" />
                      <span>{c.date} • {c.time}</span>
                      <span className="mx-1">•</span>
                      <span>{c.consultationType === 'video' ? 'Бейнекеңес 🎥' : 'Чат 💬'}</span>
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.type === 'couple'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {c.type === 'couple'
                      ? (language === 'kk' ? 'Жұптық (күйеуіммен)' : 'Парная (с мужем)')
                      : (language === 'kk' ? 'Жеке сессия' : 'Индивидуально')}
                  </span>
                </div>

                {/* Pre-session note summary */}
                {c.topicNote && (
                  <div className="bg-white/80 p-2.5 rounded-xl border border-purple-100/60 text-xs text-slate-700">
                    <span className="font-bold text-slate-800 block text-[11px] text-purple-900 mb-0.5">
                      {language === 'kk' ? 'Талқыланатын тақырып:' : 'Тема для обсуждения:'}
                    </span>
                    <p className="whitespace-pre-line text-[11px] leading-relaxed">{c.topicNote}</p>
                  </div>
                )}

                {/* Homework Tasks from Psychologist */}
                {c.homeworkTasks && c.homeworkTasks.length > 0 && (
                  <div className="bg-white p-3 rounded-xl border border-purple-100 space-y-2">
                    <span className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>{language === 'kk' ? 'Психологтың ұсынған тапсырмалары:' : 'Рекомендованные задания:'}</span>
                    </span>
                    <div className="space-y-1.5">
                      {c.homeworkTasks.map((task, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-lg"
                        >
                          <span className="text-slate-700">{task}</span>
                          <button
                            onClick={() => addPsychologistHomeworkToRoutine(task)}
                            className="text-[11px] font-bold text-purple-700 hover:text-purple-900 bg-purple-100/70 hover:bg-purple-200 px-2 py-1 rounded-md cursor-pointer transition-colors"
                          >
                            {language === 'kk' ? '+ Күн тәртібіне қосу' : '+ В распорядок дня'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. AI Question Preparation Helper (Does not diagnose, warm supportive tone) */}
      <div className="bg-white rounded-3xl p-6 border border-purple-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              💡
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">
                {language === 'kk' ? 'Маманға қоятын сұрақтарды дайындау көмекшісі' : 'Помощник подготовки вопросов к специалисту'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'kk'
                  ? 'AI ойыңызды жүйелеуге көмектеседі. AI диагноз қоймайды және өзін психолог ретінде таныстырмайды.'
                  : 'ИИ помогает структурировать мысли. ИИ не ставит диагноз и не заменяет психолога.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAiHelperOpen(!isAiHelperOpen)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer self-start sm:self-auto"
          >
            {isAiHelperOpen
              ? (language === 'kk' ? 'Жабу' : 'Скрыть')
              : (language === 'kk' ? 'Сұрақтарды дайындау' : 'Подготовить вопросы')}
          </button>
        </div>

        {isAiHelperOpen && (
          <div className="pt-3 border-t border-slate-100 space-y-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {language === 'kk' ? 'Қазір сізді не мазалап жүр? (Қысқаша жазыңыз):' : 'Что вас сейчас беспокоит? (Напишите кратко):'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userFeelingInput}
                  onChange={(e) => setUserFeelingInput(e.target.value)}
                  placeholder={language === 'kk' ? 'Мысалы: Босанудан қорқамын, көңілім тез түседі...' : 'Например: Страх родов, быстрая усталость...'}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-purple-300"
                />
                <button
                  onClick={handleGenerateQuestions}
                  disabled={isGenerating}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isGenerating ? '...' : (language === 'kk' ? 'Сұрақтар ұсыну' : 'Предложить вопросы')}
                </button>
              </div>
            </div>

            {generatedQuestions.length > 0 && (
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2">
                <span className="text-xs font-extrabold text-purple-900 block">
                  {language === 'kk' ? 'Маманға қоюға ұсынылатын сұрақтар (басып сақтаңыз):' : 'Рекомендуемые вопросы специалисту (нажмите для добавления):'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {generatedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => applyGeneratedQuestion(q)}
                      className="text-left p-2.5 rounded-xl bg-white hover:bg-purple-100/70 border border-purple-100 text-xs text-slate-700 transition-colors cursor-pointer group"
                    >
                      <span className="group-hover:text-purple-900 font-medium">{q}</span>
                      <span className="text-[10px] text-purple-500 font-bold block mt-1">+ Жазбаға қосу</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Psychologists Catalog */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-800">
              {language === 'kk' ? 'Біздің мамандар' : 'Наши специалисты'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'kk'
                ? 'Барлық мамандар ресми перинаталдық сертификаттаудан өткен'
                : 'Все специалисты имеют подтвержденную перинатальную квалификацию'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {psychologists.map((psychologist) => (
            <div
              key={psychologist.id}
              className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header with photo & rating */}
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-purple-100 shrink-0 border border-purple-200">
                    <img
                      src={psychologist.photoUrl}
                      alt={psychologist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">{psychologist.name}</h4>
                    <p className="text-xs text-purple-700 font-bold">{psychologist.title}</p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                      <span className="text-amber-500 font-bold">★ {psychologist.rating}</span>
                      <span>({psychologist.reviewsCount} пікір)</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 text-xs text-slate-600 bg-slate-50/80 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{language === 'kk' ? 'Тәжірибе:' : 'Опыт:'}</span>
                    <span className="font-bold text-slate-800">{psychologist.experienceYears} жыл</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{language === 'kk' ? 'Тілдер:' : 'Языки:'}</span>
                    <span className="font-bold text-slate-800">{psychologist.languages.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">{language === 'kk' ? 'Білімі:' : 'Образование:'}</span>
                    <span className="font-medium text-slate-700 truncate max-w-[140px]" title={psychologist.education}>
                      {psychologist.education}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {psychologist.bio}
                </p>
              </div>

              {/* Price & Book Button */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    {language === 'kk' ? 'Кеңес құны' : 'Стоимость'}
                  </span>
                  <span className="text-sm font-black text-slate-800">
                    {psychologist.priceKzt.toLocaleString()} ₸
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold ml-1.5">
                    (PRO-да 2 тегін)
                  </span>
                </div>

                <button
                  onClick={() => handleOpenBooking(psychologist)}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-xs hover:scale-102 cursor-pointer flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{language === 'kk' ? 'Жазылу' : 'Записаться'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. PRO Subscription Details & Transparency */}
      <div className="bg-linear-to-br from-slate-900 to-purple-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-400 text-slate-950">
              ANA 360 PRO Тарифы
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {language === 'kk' ? 'Ана мен баланың толық жан тыныштығы' : 'Полное спокойствие для мамы и малыша'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{language === 'kk' ? 'Айына 2 психолог кеңесі (әрқайсысы 45 минут)' : '2 консультации психолога в месяц (по 45 минут)'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{language === 'kk' ? 'Дәрігердің басымдықты жауап беруі (15 минутта)' : 'Приоритетный ответ врача (в течение 15 мин)'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{language === 'kk' ? 'Жұптық кеңестер (жұбайыңызбен бірге)' : 'Парные консультации с супругом'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{language === 'kk' ? 'Қосымша сессия: 6 000 ₸ (негізгі бағадан 25% арзан)' : 'Доп. сессия: 6 000 ₸ (скидка 25%)'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center space-y-3">
            <div className="text-3xl font-black text-amber-300">
              9 990 ₸ <span className="text-sm font-semibold text-white/80">/ай</span>
            </div>
            <p className="text-[11px] text-slate-300">
              {language === 'kk' ? 'Демо прототипте барлық PRO мүмкіндіктер ашық' : 'В демо-версии все возможности PRO активны'}
            </p>
            <div className="w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs shadow-md">
              ✓ {language === 'kk' ? 'PRO пакеті қосылған' : 'Пакет PRO активен'}
            </div>
          </div>
        </div>
      </div>

      {/* 7. Strict Privacy & Boundaries Disclaimer */}
      <div className="bg-amber-50/80 border border-amber-200/80 rounded-3xl p-5 text-xs text-amber-900 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <h4 className="font-bold text-amber-950">
            {language === 'kk' ? 'Құпиялылық және этикалық шекара кепілдігі:' : 'Гарантия конфиденциальности и этики:'}
          </h4>
          <p>
            {language === 'kk'
              ? 'Психологпен сөйлесу жазбалары мен чат хаттары тек сізге және таңдаған маманға ғана тиесілі. Олар күйеуіңізге, қауымдастыққа немесе жеке дәрігеріңізге автоматты түрде АШЫЛМАЙДЫ. Психолог медициналық картаңызды автоматты көрмейді.'
              : 'Записи и чаты с психологом доступны только вам и специалисту. Они НЕ передаются мужу, сообществу или врачу. Психолог не имеет автоматического доступа к медкарте.'}
          </p>
        </div>
      </div>

      {/* 8. Emergency Crisis Hotlines (Free for Everyone, No Subscription Required) */}
      <div className="bg-rose-50/90 border border-rose-200 rounded-3xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-rose-800 font-extrabold text-sm">
          <PhoneCall className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>
            {language === 'kk'
              ? 'Шұғыл дағдарыстық көмек (Жазылымға тәуелсіз, тегін және тәулік бойы)'
              : 'Экстренная кризисная помощь (Бесплатно, круглосуточно, без подписки)'}
          </span>
        </div>
        <p className="text-xs text-rose-700 leading-relaxed">
          {language === 'kk'
            ? 'Егер сіз өзіңізді немесе нәрестені қауіпте сезінсеңіз, ауыр дағдарыс пен көтере алмайтын үрей болса — мемлекеттік тегін қолдау желісіне хабарласыңыз:'
            : 'Если вы испытываете невыносимую тревогу, кризис или угрозу безопасности — обратитесь на государственные горячие линии:'}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <div className="px-3.5 py-2 rounded-xl bg-white border border-rose-200 font-bold text-xs text-rose-900 flex items-center gap-2 shadow-2xs">
            <span className="text-rose-600 font-black text-sm">111</span>
            <span>– {language === 'kk' ? 'Аманат / Бақытты отбасы сенім телефоны' : 'Линия доверия для семей'}</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-rose-200 font-bold text-xs text-rose-900 flex items-center gap-2 shadow-2xs">
            <span className="text-rose-600 font-black text-sm">150</span>
            <span>– {language === 'kk' ? 'Ұлттық сенім телефоны' : 'Национальная линия доверия'}</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-rose-200 font-bold text-xs text-rose-900 flex items-center gap-2 shadow-2xs">
            <span className="text-rose-600 font-black text-sm">103</span>
            <span>– {language === 'kk' ? 'Жедел медициналық көмек' : 'Скорая медицинская помощь'}</span>
          </div>
        </div>
      </div>

      {/* 9. Booking Modal */}
      {selectedPsychologist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl border border-purple-100 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                  🌷
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">
                    {language === 'kk' ? 'Психологпен кеңеске жазылу' : 'Запись на консультацию'}
                  </h3>
                  <p className="text-xs text-slate-500">{selectedPsychologist.name}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPsychologist(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Type: Individual vs Couple */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {language === 'kk' ? 'Кеңес форматы:' : 'Формат консультации:'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBookingType('individual');
                    setIsSharedWithHusband(false);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    bookingType === 'individual'
                      ? 'border-purple-500 bg-purple-50 text-purple-900 ring-1 ring-purple-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="font-bold text-xs flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-purple-600" />
                    <span>{language === 'kk' ? 'Жеке кеңес' : 'Индивидуально'}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {language === 'kk' ? 'Тек сіз және маман' : 'Только вы и специалист'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBookingType('couple');
                    setIsSharedWithHusband(true);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    bookingType === 'couple'
                      ? 'border-purple-500 bg-purple-50 text-purple-900 ring-1 ring-purple-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="font-bold text-xs flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-600" />
                    <span>{language === 'kk' ? 'Жұптық кеңес' : 'Парная консультация'}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {language === 'kk' ? 'Күйеуіңізбен бірге' : 'Вместе с супругом'}
                  </p>
                </button>
              </div>
            </div>

            {/* Video vs Chat */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {language === 'kk' ? 'Байланыс түрі:' : 'Канал связи:'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConsultationType('video')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    consultationType === 'video'
                      ? 'border-purple-500 bg-purple-50 text-purple-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <Video className="w-4 h-4 text-purple-600" />
                  <span>{language === 'kk' ? 'Бейнекеңес (45 мин)' : 'Видеозвонок (45 мин)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType('chat')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    consultationType === 'chat'
                      ? 'border-purple-500 bg-purple-50 text-purple-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 text-purple-600" />
                  <span>{language === 'kk' ? 'Мәтіндік чат' : 'Текстовый чат'}</span>
                </button>
              </div>
            </div>

            {/* Available Slots */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {language === 'kk' ? 'Бос уақытты таңдаңыз:' : 'Выберите свободное время:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {selectedPsychologist.availableSlots.map((slot, idx) => {
                  const isChosen =
                    selectedSlot?.date === slot.date && selectedSlot?.time === slot.time;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                        isChosen
                          ? 'border-purple-500 bg-purple-600 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block text-[11px] font-bold">{slot.date}</span>
                      <span className="block text-xs font-black">{slot.time}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* «Не туралы сөйлескім келеді?» Questionnaire */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <span>{language === 'kk' ? '«Не туралы сөйлескім келеді?»' : '«О чем я хочу поговорить?»'}</span>
                </label>
                <span className="text-[10px] text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded-md">
                  {language === 'kk' ? 'Психологқа алдын ала барады' : 'Заранее видит специалист'}
                </span>
              </div>
              <textarea
                value={topicNote}
                onChange={(e) => setTopicNote(e.target.value)}
                rows={3}
                placeholder={
                  language === 'kk'
                    ? 'Мысалы: Босанудан қорыққанда тыныстау тәсілдерін үйренгім келеді...'
                    : 'Например: Хочу обсудить нарастающую тревогу перед родами...'
                }
                className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-purple-300 resize-none"
              />
            </div>

            {/* Husband notification toggle */}
            {bookingType === 'individual' && (
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <input
                  type="checkbox"
                  checked={isSharedWithHusband}
                  onChange={(e) => setIsSharedWithHusband(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-400"
                />
                <span>
                  {language === 'kk'
                    ? 'Күйеуіме кеңес күні мен уақытын көрсету (мазмұны құпия қалады)'
                    : 'Показать мужу время консультации (содержание остается тайной)'}
                </span>
              </label>
            )}

            {/* Actions */}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedPsychologist(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                {language === 'kk' ? 'Бас тарту' : 'Отмена'}
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                disabled={!selectedSlot}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all disabled:opacity-50"
              >
                {language === 'kk' ? 'Күнтізбеге сақтау & Жазылу' : 'Записаться в календарь'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
