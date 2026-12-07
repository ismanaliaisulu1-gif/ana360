import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Sparkles, Smile, Meh, Frown, AlertCircle, HeartPulse, Moon, Check } from 'lucide-react';
import { DiaryEntry } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ConditionDiaryModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { addDiaryEntry, activePatient, language, theme, setDemoStep } = useApp();

  const [mood, setMood] = useState<DiaryEntry['mood']>('anxious');
  const [sleepHours, setSleepHours] = useState<number>(7);
  const [rawText, setRawText] = useState<string>(
    'Түстен кейін басым айналып, екі аяғым қатты ісінді. Қан қысымым 135/85 көрсетті.'
  );
  const [isAiStructuring, setIsAiStructuring] = useState<boolean>(false);
  const [structuredResult, setStructuredResult] = useState<DiaryEntry['structured'] | null>(null);

  if (!isOpen) return null;

  const isPink = theme === 'pink';

  const moods: { id: DiaryEntry['mood']; label: string; icon: string }[] = [
    { id: 'great', label: language === 'kk' ? 'Керемет' : 'Отлично', icon: '🌸' },
    { id: 'calm', label: language === 'kk' ? 'Тыныш' : 'Спокойно', icon: '🕊️' },
    { id: 'tired', label: language === 'kk' ? 'Шаршау' : 'Усталость', icon: '🥱' },
    { id: 'anxious', label: language === 'kk' ? 'Мазасыз' : 'Тревожно', icon: '🥺' },
    { id: 'pain', label: language === 'kk' ? 'Ауырсыну' : 'Боль', icon: '🤕' },
  ];

  const handleStructureWithAi = async () => {
    if (!rawText.trim()) return;
    setIsAiStructuring(true);

    try {
      const res = await fetch('/api/ai/structure-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText,
          week: activePatient.week,
          lang: language,
        }),
      });
      const data = await res.json();
      setStructuredResult({
        complaint: data.complaint || rawText,
        onset: data.onset || (language === 'kk' ? 'Соңғы 24 сағат' : 'Последние 24 часа'),
        doctorQuestion:
          data.doctorQuestion ||
          (language === 'kk'
            ? 'Бұл белгілер осы мерзімде қауіпті ме? Жедел тексеру қажет пе?'
            : 'Опасны ли эти симптомы на данном сроке? Требуется ли срочный осмотр?'),
        potentialRiskNotice: data.potentialRiskNotice,
      });
    } catch {
      // Deterministic fallback
      setStructuredResult({
        complaint:
          language === 'kk'
            ? 'Бас айналу, екі аяқтың айқын ісінуі, артериялық гипертензия (135/85 мм сын.бағ.)'
            : 'Головокружение, выраженная отечность обеих ног, повышение давления (135/85 мм рт.ст.)',
        onset:
          language === 'kk'
            ? 'Бүгін түстен кейін байқалған, қарқыны күшейіп келеді'
            : 'Появилось сегодня во второй половине дня, нарастает',
        doctorQuestion:
          language === 'kk'
            ? 'Бұл преэклампсия белгісі болуы мүмкін бе? Бүгін қабылдауға келуім керек пе?'
            : 'Может ли это быть преэклампсией? Нужно ли подойти на внеплановый осмотр сегодня?',
        potentialRiskNotice:
          language === 'kk'
            ? 'ЕСКЕРТУ: 3-триместрдегі гипертензия мен ісіну акушер-гинекологтың жедел қарауын талап етеді.'
            : 'ВНИМАНИЕ: Гипертензия и отеки в 3-м триместре требуют безотлагательного осмотра акушера.',
      });
    } finally {
      setIsAiStructuring(false);
    }
  };

  const handleConfirmAndSave = () => {
    if (!structuredResult) return;

    addDiaryEntry({
      mood,
      sleepHours,
      rawText,
      structured: structuredResult,
    });

    // Advance demo step to Step 2 (Doctor sees signal)
    setDemoStep(2);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div
          className={`p-5 flex items-center justify-between border-b ${
            isPink
              ? 'bg-rose-50/70 border-rose-100 text-rose-950'
              : 'bg-sky-50/70 border-sky-100 text-sky-950'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-xs ${
                isPink ? 'bg-rose-200 text-rose-800' : 'bg-sky-200 text-sky-800'
              }`}
            >
              📝
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {language === 'kk' ? 'Жағдай күнделігін жазу' : 'Запись в дневник самочувствия'}
              </h2>
              <p className="text-xs text-slate-500">
                {activePatient.name} • {activePatient.week}-апта (3-триместр)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Mood selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
              {language === 'kk' ? '1. Бүгінгі көңіл күйіңіз:' : '1. Ваше настроение сегодня:'}
            </label>
            <div className="grid grid-cols-5 gap-2">
              {moods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    mood === m.id
                      ? isPink
                        ? 'bg-rose-100/80 border-rose-400 text-rose-900 shadow-xs ring-1 ring-rose-400'
                        : 'bg-sky-100/80 border-sky-400 text-sky-900 shadow-xs ring-1 ring-sky-400'
                      : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-2xl mb-1">{m.icon}</span>
                  <span className="text-xs font-bold">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sleep hours */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-indigo-500" />
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {language === 'kk' ? '2. Түнгі ұйқы ұзақтығы:' : '2. Продолжительность сна:'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {language === 'kk' ? 'Жүктілік кезінде 8-9 сағат ұсынылады' : 'Рекомендуется 8-9 часов'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="3"
                max="12"
                step="0.5"
                value={sleepHours}
                onChange={(e) => setSleepHours(parseFloat(e.target.value))}
                className="w-28 accent-rose-500"
              />
              <span className="text-sm font-extrabold text-slate-800 min-w-10 text-right">
                {sleepHours} {language === 'kk' ? 'сағ.' : 'ч.'}
              </span>
            </div>
          </div>

          {/* Raw text input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {language === 'kk' ? '3. Сезімдеріңіз бен шағымдарыңыз:' : '3. Ваши симптомы и ощущения:'}
              </label>
              <span className="text-[11px] text-slate-400">
                {language === 'kk' ? 'Өз сөзіңізбен жазыңыз' : 'Своими словами'}
              </span>
            </div>
            <textarea
              rows={3}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={
                language === 'kk'
                  ? 'Мысалы: Басым айналып, екі аяғым ісінді. Қан қысымым 135/85...'
                  : 'Например: Голова кружится, отекли ноги, давление поднялось...'
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400 leading-relaxed"
            />
          </div>

          {/* AI structure button */}
          {!structuredResult && (
            <button
              onClick={handleStructureWithAi}
              disabled={isAiStructuring || !rawText.trim()}
              className={`w-full py-3.5 px-4 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] cursor-pointer disabled:opacity-50 ${
                isPink
                  ? 'bg-linear-to-r from-rose-500 via-pink-500 to-rose-500 hover:from-rose-600 hover:to-pink-600 shadow-rose-200'
                  : 'bg-linear-to-r from-sky-500 via-indigo-500 to-sky-500 hover:from-sky-600 hover:to-indigo-600 shadow-sky-200'
              }`}
            >
              {isAiStructuring ? (
                <>
                  <span className="animate-spin text-base">🦋</span>
                  <span>{language === 'kk' ? 'AI жазбаны құрылымдауда...' : 'ИИ структурирует запись...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'kk' ? 'AI арқылы құрылымдау ✨' : 'Структурировать через ИИ ✨'}</span>
                </>
              )}
            </button>
          )}

          {/* AI Structured Review Preview (Mother edits and confirms) */}
          {structuredResult && (
            <div className="space-y-4 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">✨</span>
                  <h3 className="text-sm font-bold text-slate-800">
                    {language === 'kk' ? 'Дәрігерге арналған құрылымдалған жазба:' : 'Структурированная запись для врача:'}
                  </h3>
                </div>
                <button
                  onClick={() => setStructuredResult(null)}
                  className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                >
                  {language === 'kk' ? 'Қайта жазу' : 'Переписать'}
                </button>
              </div>

              {/* 1. Не мазалайды? */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  📌 {language === 'kk' ? 'Не мазалайды?' : 'Что беспокоит?'}
                </label>
                <input
                  type="text"
                  value={structuredResult.complaint}
                  onChange={(e) =>
                    setStructuredResult({ ...structuredResult, complaint: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              {/* 2. Қашан басталды? */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  ⏱️ {language === 'kk' ? 'Қашан басталды?' : 'Когда началось?'}
                </label>
                <input
                  type="text"
                  value={structuredResult.onset}
                  onChange={(e) =>
                    setStructuredResult({ ...structuredResult, onset: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              {/* 3. Дәрігерге сұрағы */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  🩺 {language === 'kk' ? 'Дәрігерге сұрағы:' : 'Вопрос к врачу:'}
                </label>
                <input
                  type="text"
                  value={structuredResult.doctorQuestion}
                  onChange={(e) =>
                    setStructuredResult({ ...structuredResult, doctorQuestion: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              {/* Medical Notice */}
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  {structuredResult.potentialRiskNotice ||
                    (language === 'kk'
                      ? 'Медициналық ескерту: AI диагноз қоймайды. Жазбаны растаған соң, ол дәрігердің бақылау тақтасына шұғыл жолданады.'
                      : 'Медицинское уведомление: ИИ не ставит диагноз. После подтверждения запись поступит врачу.')}
                </p>
              </div>

              {/* Confirm and send button */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-1/3 py-3 px-4 rounded-2xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {language === 'kk' ? 'Болдырмау' : 'Отмена'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAndSave}
                  className={`w-2/3 py-3 px-4 rounded-2xl text-xs font-bold text-white flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
                    isPink
                      ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                      : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{language === 'kk' ? 'Өңдеуді растап, дәрігерге жіберу' : 'Подтвердить и отправить врачу'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
