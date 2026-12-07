import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTheme } from '../../utils/themeHelper';
import {
  Heart,
  BookOpen,
  Mail,
  Camera,
  Mic,
  Sparkles,
  Download,
  Share2,
  Trash2,
  Edit3,
  Calendar,
  Lock,
  Plus,
  Play,
  Printer,
  ChevronRight,
  Smile,
  Send,
} from 'lucide-react';
import { WeeklyMemory, BabyLetter, MemoryAlbumConfig } from '../../types';
import babyCloudImg from '../../assets/images/cute_baby_cloud_1793723951959.jpg';

export const BabyMemoriesSection: React.FC = () => {
  const {
    activePatient,
    weeklyMemories,
    saveWeeklyMemory,
    deleteWeeklyMemory,
    babyLetters,
    saveBabyLetter,
    deleteBabyLetter,
    toggleShareMemoryWithHusband,
    theme,
    language,
    showToast,
  } = useApp();

  const colors = getTheme(theme);
  const isPink = theme === 'pink';

  // Sub-tab: 40-week history vs Letters to baby
  const [activeSubTab, setActiveSubTab] = useState<'timeline' | 'letters'>('timeline');

  // Selected week in 40-week timeline
  const [selectedWeek, setSelectedWeek] = useState<number>(activePatient.week || 28);

  // Edit / Add Memory Modal State
  const [isMemoryModalOpen, setIsMemoryModalOpen] = useState(false);
  const [memoryTitle, setMemoryTitle] = useState('');
  const [memoryNote, setMemoryNote] = useState('');
  const [memoryMood, setMemoryMood] = useState('🥰');
  const [memoryPhotoUrl, setMemoryPhotoUrl] = useState('');

  // Letter to Baby Modal State
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterPromptTopic, setLetterPromptTopic] = useState('');
  const [letterContent, setLetterContent] = useState('');
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordedAudioDuration, setRecordedAudioDuration] = useState<string | null>(null);

  // Album Generator Modal
  const [isAlbumModalOpen, setIsAlbumModalOpen] = useState(false);
  const [albumConfig, setAlbumConfig] = useState<MemoryAlbumConfig>({
    title: 'Айсұлу мен кішкентай балапанның күнделігі 🌷',
    babyDedication: 'Біз сені шексіз махаббатпен күтудеміз, сүйікті бөбегіміз...',
    coverTheme: 'pink',
    includeAllWeeks: true,
    includeAllLetters: true,
  });

  // Prompt ideas for letters
  const letterPrompts = [
    {
      topic: language === 'kk' ? 'Алғашқы сезімдерім' : 'Первые чувства',
      title: language === 'kk' ? 'Сені күтіп жүргендегі алғашқы сезімім' : 'Мои первые чувства в ожидании тебя',
      draftKk: 'Сенің бар екеніңді білген күнгі қуанышымды сөзбен айтып жеткізу мүмкін емес. Жүрегім лүпілдеп, бұл әлемге жаңа ғажайыптың келетінін сездім...',
      draftRu: 'В тот день, когда я узнала о тебе, моё сердце наполнилось невероятным трепетом и нежностью. Ты самое чудесное, что случилось со мной...',
    },
    {
      topic: language === 'kk' ? 'Алғашқы тепкен сәтің' : 'Первый толчок',
      title: language === 'kk' ? 'Алғашқы қимылыңды сезген ерекше күн' : 'Особенный день, когда я почувствовала твое движение',
      draftKk: 'Бүгін сен алғаш рет іштен нәзік қана қозғалдың. Бұл көбелектің қанатындай жылы, ғажайып сезім еді. Біз сенімен байланыстамыз, балапаным!',
      draftRu: 'Сегодня ты впервые легонько шевельнулся внутри. Это было похоже на прикосновение крыльев бабочки. Мы теперь единое целое, мой малыш!',
    },
    {
      topic: language === 'kk' ? 'Әкең екеумізден хат' : 'Письмо от папы и мамы',
      title: language === 'kk' ? 'Әкең екеуміз сені қалай күтудеміз' : 'Как папа и мама готовятся к встрече с тобой',
      draftKk: 'Әкең күнде кешке ішімді ұстап, саған ертегі айтып, жақсы сөздер сыбырлайды. Біз сенің жайлы бөлмең мен киімдеріңді дайындап жатырмыз...',
      draftRu: 'Каждый вечер папа нежно гладит животик и тихо говорит с тобой. Мы с любовью готовим твой уютный уголок...',
    },
  ];

  const currentWeekMemory = weeklyMemories[selectedWeek];

  const openMemoryEditor = (wk: number) => {
    setSelectedWeek(wk);
    const existing = weeklyMemories[wk];
    setMemoryTitle(existing?.title || '');
    setMemoryNote(existing?.note || '');
    setMemoryMood(existing?.mood || '🥰');
    setMemoryPhotoUrl(existing?.photoUrls?.[0] || '');
    setIsMemoryModalOpen(true);
  };

  const handleSaveMemory = () => {
    saveWeeklyMemory(selectedWeek, {
      week: selectedWeek,
      title: memoryTitle.trim() || `${selectedWeek}-ші апта естелігі`,
      note: memoryNote.trim(),
      mood: memoryMood,
      photoUrls: memoryPhotoUrl ? [memoryPhotoUrl] : [babyCloudImg],
    });
    setIsMemoryModalOpen(false);
  };

  const handleApplyPrompt = (p: typeof letterPrompts[0]) => {
    setLetterPromptTopic(p.topic);
    setLetterTitle(p.title);
    setLetterContent(language === 'kk' ? p.draftKk : p.draftRu);
  };

  const handleToggleAudioRecord = () => {
    if (!isRecordingAudio) {
      setIsRecordingAudio(true);
      showToast(language === 'kk' ? 'Дауыс жазылуда... 🎙️' : 'Идет запись голоса... 🎙️');
      setTimeout(() => {
        setIsRecordingAudio(false);
        setRecordedAudioDuration('0:42');
        showToast(language === 'kk' ? 'Дауыс жазбасы сәтті сақталды (0:42)!' : 'Голосовая запись сохранена (0:42)!');
      }, 2500);
    }
  };

  const handleSaveLetter = () => {
    if (!letterTitle.trim() || !letterContent.trim()) return;

    saveBabyLetter({
      week: activePatient.week,
      title: letterTitle.trim(),
      promptTopic: letterPromptTopic || (language === 'kk' ? 'Жүректен шыққан хат' : 'Письмо от сердца'),
      content: letterContent.trim(),
      audioUrl: recordedAudioDuration ? 'synthetic-voice-stream' : undefined,
      audioDuration: recordedAudioDuration || undefined,
      isSharedWithHusband: false,
    });

    setIsLetterModalOpen(false);
    setLetterTitle('');
    setLetterContent('');
    setRecordedAudioDuration(null);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. Header Banner */}
      <section
        className="rounded-[24px] p-6 sm:p-8 border shadow-sm transition-all relative overflow-hidden"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: colors.border,
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black shadow-2xs border"
              style={{
                backgroundColor: colors.badgeBg,
                borderColor: colors.border,
                color: colors.primary,
              }}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>{language === 'kk' ? 'Тегін жанұялық естелік кітабы' : 'Семейная книга воспоминаний'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: colors.text }}>
              {language === 'kk'
                ? 'Бүгінгі кішкентай сәттер — ертеңгі ең қымбат естеліктер 💗'
                : 'Сегодняшние маленькие моменты — самые ценные воспоминания завтра 💗'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed font-medium" style={{ color: colors.muted }}>
              {language === 'kk'
                ? 'Естелік альбом стилі: ақ жиекті фотолар, хат конверттері, сәбиіңізге арналған дауыстық жазбалар.'
                : 'Стиль альбома воспоминаний: фотокарточки с белой рамкой, конверты писем и аудиозаписи для малыша.'}
            </p>
          </div>

          <button
            onClick={() => setIsAlbumModalOpen(true)}
            className="px-5 py-3 rounded-[16px] text-white font-extrabold text-xs sm:text-sm shadow-md hover:scale-102 transition-all flex items-center gap-2 cursor-pointer shrink-0"
            style={{ backgroundColor: colors.primary }}
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'kk' ? 'Естелік альбомын жасау 📖' : 'Создать альбом памяти 📖'}</span>
          </button>
        </div>
      </section>

      {/* 2. Sub Tabs: 40-Week History vs Letters */}
      <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: colors.decor }}>
        <button
          onClick={() => setActiveSubTab('timeline')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all cursor-pointer"
          style={{
            backgroundColor: activeSubTab === 'timeline' ? colors.primary : '#FFFFFF',
            color: activeSubTab === 'timeline' ? '#FFFFFF' : colors.text,
            borderColor: colors.border,
            borderWidth: '1px',
          }}
        >
          <Calendar className="w-4 h-4" />
          <span>{language === 'kk' ? '1. Менің 40 апталық тарихым' : '1. Моя 40-недельная история'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('letters')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all cursor-pointer"
          style={{
            backgroundColor: activeSubTab === 'letters' ? colors.primary : '#FFFFFF',
            color: activeSubTab === 'letters' ? '#FFFFFF' : colors.text,
            borderColor: colors.border,
            borderWidth: '1px',
          }}
        >
          <Mail className="w-4 h-4" />
          <span>{language === 'kk' ? '2. Саған хат, балапаным' : '2. Письмо тебе, малыш'}</span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-full font-black"
            style={{
              backgroundColor: activeSubTab === 'letters' ? 'rgba(255,255,255,0.25)' : colors.badgeBg,
              color: activeSubTab === 'letters' ? '#FFFFFF' : colors.primary,
            }}
          >
            {babyLetters.length}
          </span>
        </button>
      </div>

      {/* 3. TAB 1: 40-Week Interactive Timeline */}
      {activeSubTab === 'timeline' && (
        <div className="space-y-6">
          {/* Week Selector Ribbon */}
          <div
            className="rounded-[24px] bg-white p-5 border shadow-sm space-y-3"
            style={{ borderColor: colors.border }}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold" style={{ color: colors.text }}>
                {language === 'kk' ? 'Апта таңдаңыз (1 - 40 апта):' : 'Выберите неделю (1 - 40 недель):'}
              </span>
              <span className="font-black" style={{ color: colors.primary }}>
                {language === 'kk' ? `Қазіргі апта: ${activePatient.week}` : `Текущая: ${activePatient.week}`}
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {Array.from({ length: 40 }, (_, i) => i + 1).map((wk) => {
                const isSelected = selectedWeek === wk;
                const isCurrent = wk === activePatient.week;
                const hasMemory = !!weeklyMemories[wk];

                return (
                  <button
                    key={wk}
                    onClick={() => setSelectedWeek(wk)}
                    className="shrink-0 w-12 h-14 rounded-[16px] border flex flex-col items-center justify-center transition-all cursor-pointer relative"
                    style={{
                      backgroundColor: isSelected ? colors.primary : isCurrent ? colors.badgeBg : '#FFFFFF',
                      borderColor: isSelected ? colors.primary : isCurrent ? colors.primary : colors.border,
                      color: isSelected ? '#FFFFFF' : isCurrent ? colors.primary : colors.text,
                      transform: isSelected ? 'scale(1.05)' : 'none',
                    }}
                  >
                    <span className="text-[10px] uppercase font-bold">апта</span>
                    <span className="text-sm font-black">{wk}</span>
                    {hasMemory && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Week Detail Card (Scrapbook photo album style) */}
          <div
            className="rounded-[24px] bg-white p-6 sm:p-8 border shadow-sm space-y-6"
            style={{ borderColor: colors.border }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3" style={{ borderColor: colors.decor }}>
              <div>
                <span className="text-xs font-black uppercase tracking-wider" style={{ color: colors.primary }}>
                  {selectedWeek}-ші апта естелігі
                </span>
                <h3 className="text-xl font-extrabold" style={{ color: colors.text }}>
                  {currentWeekMemory?.title || `${selectedWeek}-ші апта сәті`}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {currentWeekMemory && (
                  <button
                    onClick={() => toggleShareMemoryWithHusband(selectedWeek)}
                    className="px-3.5 py-2 rounded-[14px] text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer hover:bg-slate-50"
                    style={{
                      backgroundColor: currentWeekMemory.isSharedWithHusband ? colors.decorLight : '#FFFFFF',
                      borderColor: colors.border,
                      color: currentWeekMemory.isSharedWithHusband ? colors.primary : colors.text,
                    }}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>
                      {currentWeekMemory.isSharedWithHusband
                        ? (language === 'kk' ? 'Күйеуіме ашық ✓' : 'Видно мужу ✓')
                        : (language === 'kk' ? 'Күйеуімен бөлісу' : 'Поделиться с мужем')}
                    </span>
                  </button>
                )}

                <button
                  onClick={() => openMemoryEditor(selectedWeek)}
                  className="px-4 py-2 rounded-[14px] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>
                    {currentWeekMemory
                      ? (language === 'kk' ? 'Өңдеу' : 'Редактировать')
                      : (language === 'kk' ? 'Естелік жазу' : 'Добавить')}
                  </span>
                </button>
              </div>
            </div>

            {/* Memory Content or Empty Prompt */}
            {currentWeekMemory ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* White-bordered photo album Polaroid style */}
                <div className="md:col-span-1 p-3 bg-white rounded-[20px] shadow-md border-4 border-white max-h-68 rotate-[-1deg] transition-transform hover:rotate-0">
                  <div className="w-full h-48 rounded-[14px] overflow-hidden bg-slate-100">
                    <img
                      src={currentWeekMemory.photoUrls[0] || babyCloudImg}
                      alt="Естелік суреті"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[11px] font-bold text-center mt-2" style={{ color: colors.muted }}>
                    {selectedWeek}-апта естелігі 📸
                  </p>
                </div>

                <div className="md:col-span-2 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{currentWeekMemory.mood || '🥰'}</span>
                      <span className="text-xs" style={{ color: colors.muted }}>
                        {language === 'kk' ? 'Сақталған күн:' : 'Дата записи:'} {currentWeekMemory.updatedAt}
                      </span>
                    </div>

                    <p
                      className="text-sm sm:text-base leading-relaxed whitespace-pre-line p-5 rounded-[18px] border shadow-inner"
                      style={{
                        backgroundColor: colors.decorLight,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                    >
                      {currentWeekMemory.note}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => deleteWeeklyMemory(selectedWeek)}
                      className="text-xs font-bold hover:underline flex items-center gap-1 cursor-pointer transition-colors"
                      style={{ color: colors.muted }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{language === 'kk' ? 'Өшіру' : 'Удалить'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="py-12 px-6 rounded-[20px] border border-dashed text-center space-y-3"
                style={{ backgroundColor: colors.decorLight, borderColor: colors.decor }}
              >
                <div className="text-4xl">🌷</div>
                <h4 className="text-base font-extrabold" style={{ color: colors.text }}>
                  {language === 'kk'
                    ? 'Осы аптадан есте қалған бір сәтті сақтағың келе ме? 🌷'
                    : 'Хотите сохранить момент из этой недели? 🌷'}
                </h4>
                <p className="text-xs sm:text-sm max-w-md mx-auto" style={{ color: colors.muted }}>
                  {language === 'kk'
                    ? 'Ішіңіздің фотосы, сәбидің алғашқы қимылы немесе отбасылық жылы кеш туралы қысқа жазба қалдырыңыз.'
                    : 'Добавьте фото животика, снимок УЗИ или теплые мысли об этом периоде.'}
                </p>
                <button
                  onClick={() => openMemoryEditor(selectedWeek)}
                  className="px-5 py-2.5 rounded-[16px] border text-xs font-bold shadow-2xs hover:bg-slate-50 transition-colors cursor-pointer"
                  style={{ backgroundColor: '#FFFFFF', borderColor: colors.border, color: colors.primary }}
                >
                  + {language === 'kk' ? 'Естелік қосу' : 'Добавить воспоминание'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. TAB 2: Letters to Baby (Envelope / Paper Style) */}
      {activeSubTab === 'letters' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold" style={{ color: colors.text }}>
                {language === 'kk' ? 'Сәбиіме жазылған хаттар' : 'Письма моему малышу'}
              </h3>
              <p className="text-xs sm:text-sm" style={{ color: colors.muted }}>
                {language === 'kk'
                  ? 'Болашақта сәбиіңіз өскенде оқитын ең ыстық сөздер мен анасының дауысы'
                  : 'Самые теплые слова и ваш голос, которые ребенок услышит в будущем'}
              </p>
            </div>

            <button
              onClick={() => setIsLetterModalOpen(true)}
              className="px-4 py-2.5 rounded-[16px] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs cursor-pointer hover:scale-102 transition-all"
              style={{ backgroundColor: colors.primary }}
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'kk' ? 'Жаңа хат жазу' : 'Написать письмо'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {babyLetters.map((letter) => (
              <div
                key={letter.id}
                className="rounded-[24px] bg-[#FFFAF5] p-6 border shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between relative overflow-hidden"
                style={{ borderColor: colors.border }}
              >
                {/* Envelope stamp badge */}
                <div className="absolute top-4 right-4 opacity-75">
                  <span className="text-2xl select-none">💌</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span
                      className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border"
                      style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                    >
                      {letter.promptTopic}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold mt-1" style={{ color: colors.text }}>
                      {letter.title}
                    </h4>
                    <span className="text-[11px] font-medium" style={{ color: colors.muted }}>
                      {letter.date}
                    </span>
                  </div>

                  <p className="text-sm font-serif italic leading-relaxed whitespace-pre-line p-4 rounded-[16px] bg-white border border-amber-100/70 text-slate-700 shadow-2xs">
                    "{letter.content}"
                  </p>

                  {/* Audio note pill if attached */}
                  {letter.audioDuration && (
                    <div
                      className="flex items-center justify-between p-2.5 rounded-[14px] border text-xs"
                      style={{ backgroundColor: colors.badgeBg, borderColor: colors.border, color: colors.primary }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full text-white flex items-center justify-center shrink-0 shadow-2xs"
                          style={{ backgroundColor: colors.primary }}
                        >
                          <Play className="w-3.5 h-3.5 fill-white translate-x-0.5" />
                        </div>
                        <span className="font-bold">
                          {language === 'kk' ? 'Анасының дауысымен жазылған' : 'Запись голоса мамы'}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold">
                        {letter.audioDuration}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: colors.decor }}>
                  <span style={{ color: colors.muted }}>
                    {letter.week}-ші аптада жазылды
                  </span>
                  <button
                    onClick={() => deleteBabyLetter(letter.id)}
                    className="hover:text-rose-600 cursor-pointer transition-colors"
                    style={{ color: colors.muted }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Memory Editor Modal */}
      {isMemoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-2xl border space-y-4" style={{ borderColor: colors.border }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: colors.decor }}>
              <h3 className="font-extrabold text-base" style={{ color: colors.text }}>
                {selectedWeek}-ші апта естелігі
              </h3>
              <button
                onClick={() => setIsMemoryModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs cursor-pointer hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                {language === 'kk' ? 'Тақырыбы:' : 'Заголовок:'}
              </label>
              <input
                type="text"
                value={memoryTitle}
                onChange={(e) => setMemoryTitle(e.target.value)}
                placeholder="Мысалы: Алғаш рет балапанның жүрек соғысын естідік..."
                className="w-full px-3.5 py-2.5 rounded-[14px] border text-xs focus:outline-hidden"
                style={{ borderColor: colors.decor }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                {language === 'kk' ? 'Көңіл күй белгішесі:' : 'Эмоция:'}
              </label>
              <div className="flex gap-2 text-xl">
                {['🥰', '🌸', '✨', '🤱', '💖', '😴'].map((emo) => (
                  <button
                    key={emo}
                    type="button"
                    onClick={() => setMemoryMood(emo)}
                    className="w-10 h-10 rounded-[12px] border flex items-center justify-center cursor-pointer transition-all"
                    style={{
                      backgroundColor: memoryMood === emo ? colors.badgeBg : '#FFFFFF',
                      borderColor: memoryMood === emo ? colors.primary : colors.decor,
                      transform: memoryMood === emo ? 'scale(1.1)' : 'none',
                    }}
                  >
                    {emo}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                {language === 'kk' ? 'Естелік мәтіні:' : 'Текст воспоминания:'}
              </label>
              <textarea
                value={memoryNote}
                onChange={(e) => setMemoryNote(e.target.value)}
                rows={3}
                placeholder="Осы аптадағы ең жылы сезімдеріңіз бен естеліктеріңіз..."
                className="w-full px-3.5 py-2.5 rounded-[14px] border text-xs focus:outline-hidden resize-none"
                style={{ borderColor: colors.decor }}
              />
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setIsMemoryModalOpen(false)}
                className="flex-1 py-2.5 rounded-[16px] border text-xs font-bold cursor-pointer"
                style={{ borderColor: colors.decor, color: colors.muted }}
              >
                Бас тарту
              </button>
              <button
                type="button"
                onClick={handleSaveMemory}
                className="flex-1 py-2.5 rounded-[16px] text-white text-xs font-bold shadow-xs cursor-pointer hover:scale-102 transition-all"
                style={{ backgroundColor: colors.primary }}
              >
                Сақтау 💗
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Letter to Baby Modal */}
      {isLetterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border space-y-4" style={{ borderColor: colors.border }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: colors.decor }}>
              <div className="flex items-center gap-2">
                <span className="text-xl">💌</span>
                <h3 className="font-extrabold text-base" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Сәбиіме хат жазу' : 'Письмо малышу'}
                </h3>
              </div>
              <button
                onClick={() => setIsLetterModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs cursor-pointer hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            {/* Prompt Ideas Ribbon */}
            <div>
              <span className="text-[11px] font-bold block mb-1.5" style={{ color: colors.muted }}>
                {language === 'kk' ? 'Дайын тақырыптар мен идеялар:' : 'Готовые темы и идеи:'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {letterPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPrompt(p)}
                    className="p-2 rounded-[14px] text-left border text-xs cursor-pointer transition-colors"
                    style={{ backgroundColor: colors.badgeBg, borderColor: colors.decor, color: colors.text }}
                  >
                    <span className="font-bold block text-[11px]">{p.topic}</span>
                    <span className="text-[10px] line-clamp-1" style={{ color: colors.primary }}>{p.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                {language === 'kk' ? 'Хаттың тақырыбы:' : 'Заголовок:'}
              </label>
              <input
                type="text"
                value={letterTitle}
                onChange={(e) => setLetterTitle(e.target.value)}
                placeholder="Мысалы: Сен менің жүрегімдесің..."
                className="w-full px-3.5 py-2.5 rounded-[14px] border text-xs focus:outline-hidden"
                style={{ borderColor: colors.decor }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                {language === 'kk' ? 'Хат мазмұны:' : 'Текст письма:'}
              </label>
              <textarea
                value={letterContent}
                onChange={(e) => setLetterContent(e.target.value)}
                rows={5}
                placeholder="Сәбиіңізге арналған ең ыстық тілектеріңіз..."
                className="w-full px-3.5 py-2.5 rounded-[14px] border text-xs focus:outline-hidden resize-none font-serif"
                style={{ borderColor: colors.decor }}
              />
            </div>

            {/* Simulated Voice Recording */}
            <div className="p-3 rounded-[16px] border flex items-center justify-between" style={{ backgroundColor: colors.decorLight, borderColor: colors.decor }}>
              <div className="flex items-center gap-2">
                <Mic className={`w-4 h-4 ${isRecordingAudio ? 'animate-pulse text-rose-600' : 'text-slate-500'}`} />
                <span className="text-xs font-bold" style={{ color: colors.text }}>
                  {recordedAudioDuration
                    ? `${language === 'kk' ? 'Дауыс сақталды:' : 'Запись:'} ${recordedAudioDuration}`
                    : language === 'kk' ? 'Дауыстық аудио хат қосу' : 'Добавить голос'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleToggleAudioRecord}
                className="px-3 py-1.5 rounded-[12px] text-xs font-bold cursor-pointer transition-all border"
                style={{
                  backgroundColor: isRecordingAudio ? colors.primary : '#FFFFFF',
                  color: isRecordingAudio ? '#FFFFFF' : colors.text,
                  borderColor: colors.border,
                }}
              >
                {isRecordingAudio ? 'Тоқтату...' : 'Жазуды бастау 🎙️'}
              </button>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setIsLetterModalOpen(false)}
                className="flex-1 py-2.5 rounded-[16px] border text-xs font-bold cursor-pointer"
                style={{ borderColor: colors.decor, color: colors.muted }}
              >
                Бас тарту
              </button>
              <button
                type="button"
                onClick={handleSaveLetter}
                disabled={!letterTitle.trim() || !letterContent.trim()}
                className="flex-1 py-2.5 rounded-[16px] text-white text-xs font-bold shadow-md cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: colors.primary }}
              >
                Хатты сақтау 💌
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Memory Album Generator Modal */}
      {isAlbumModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border space-y-6" style={{ borderColor: colors.border }}>
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: colors.decor }}>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-[14px] flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: colors.primary }}
                >
                  📖
                </div>
                <div>
                  <h3 className="font-extrabold text-lg" style={{ color: colors.text }}>
                    {language === 'kk' ? '«Балапанымның естеліктері» Альбомы' : 'Альбом воспоминаний'}
                  </h3>
                  <p className="text-xs" style={{ color: colors.muted }}>
                    {language === 'kk' ? 'Басып шығаруға және PDF сақтауға арналған' : 'Готов для печати и сохранения в PDF'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAlbumModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            {/* Album Configuration */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Альбом мұқабасының атауы:' : 'Название обложки:'}
                </label>
                <input
                  type="text"
                  value={albumConfig.title}
                  onChange={(e) => setAlbumConfig({ ...albumConfig, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-[14px] border text-xs font-bold focus:outline-hidden"
                  style={{ borderColor: colors.decor }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: colors.text }}>
                  {language === 'kk' ? 'Сәбиге арнау сөзі:' : 'Посвящение малышу:'}
                </label>
                <textarea
                  value={albumConfig.babyDedication}
                  onChange={(e) => setAlbumConfig({ ...albumConfig, babyDedication: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 rounded-[14px] border text-xs focus:outline-hidden resize-none italic"
                  style={{ borderColor: colors.decor }}
                />
              </div>
            </div>

            {/* Preview of Album Cover */}
            <div
              className="p-8 rounded-[24px] border-4 border-white shadow-inner text-center space-y-4"
              style={{ backgroundColor: colors.decorLight }}
            >
              <div className="w-20 h-20 mx-auto rounded-[20px] overflow-hidden border-2 border-white shadow-sm">
                <img src={babyCloudImg} alt="Baby Cover" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-xl font-extrabold" style={{ color: colors.text }}>{albumConfig.title}</h2>
              <p className="text-xs italic max-w-md mx-auto" style={{ color: colors.muted }}>
                "{albumConfig.babyDedication}"
              </p>
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: colors.muted }}>
                Анасы: Айсұлу • Әкесі: Ержан • 2026 жыл
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAlbumModalOpen(false)}
                className="flex-1 py-3 rounded-[16px] border text-xs font-bold cursor-pointer"
                style={{ borderColor: colors.decor, color: colors.muted }}
              >
                {language === 'kk' ? 'Жабу' : 'Закрыть'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-[16px] text-white text-xs font-black shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                style={{ backgroundColor: colors.primary }}
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'kk' ? 'PDF сақтау & Басып шығару' : 'Печать & Сохранить PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
