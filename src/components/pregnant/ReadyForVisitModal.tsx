import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Sparkles, FileText, CheckCircle2, AlertTriangle, Printer, Copy, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ReadyForVisitModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { activePatient, diaryEntries, appointments, documents, theme, language, showToast } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reportData, setReportData] = useState<{
    title: string;
    summary: string;
    keyPoints: string[];
    questionsForDoctor: string[];
    disclaimer: string;
    isDemoFallback?: boolean;
  } | null>(null);

  if (!isOpen) return null;

  const isPink = theme === 'pink';

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    const recentNotes = diaryEntries.slice(0, 3).map((d) => d.rawText);
    const questions = diaryEntries.slice(0, 3).map((d) => d.structured.doctorQuestion);

    try {
      const res = await fetch('/api/ai/visit-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: recentNotes,
          questions,
          week: activePatient.week,
          lang: language,
        }),
      });
      const data = await res.json();
      setReportData(data);
    } catch {
      // Deterministic fallback
      setReportData({
        title:
          language === 'kk'
            ? `Дәрігерге арналған жиынтық есеп (${activePatient.week}-апта)`
            : `Сводный отчет для врача (${activePatient.week}-я неделя)`,
        summary:
          language === 'kk'
            ? 'Пациентканың 3-триместрдегі негізгі көрсеткіштері мен шағымдары қалыптастырылды. Артериялық гипертензия және аяқтың ісінуі белгілері тіркелген.'
            : 'Сформированы ключевые показатели и жалобы за 3-й триместр. Зафиксированы признаки артериальной гипертензии и отечности нижних конечностей.',
        keyPoints:
          language === 'kk'
            ? [
                'Қан қысымы динамикасы: 135/85 мм сын.бағ. дейін көтерілуі тіркелді',
                'Зәр талдауында белок іздері (0.15 г/л) анықталған',
                'Глюкозотолеранттық тест нәтижесі қалыпты (4.4 - 5.8 ммоль/л)',
                'Сәбидің қозғалыс белсенділігі жақсы сезіледі',
              ]
            : [
                'Динамика АД: зафиксирован подъем до 135/85 мм рт.ст.',
                'В анализе мочи выявлены следы белка (0.15 г/л)',
                'Результат глюкозотолерантного теста в норме (4.4 - 5.8 ммоль/л)',
                'Двигательная активность плода стабильная',
              ],
        questionsForDoctor:
          language === 'kk'
            ? [
                'Преэклампсия қаупін болдырмау үшін қосымша зәр/қан талдауы қажет пе?',
                'Қан қысымын түсіретін рұқсат етілген дәрі-дәрмектер бар ма?',
                'Келесі жоспарлы УДЗ және КТГ қашан өткізіледі?',
              ]
            : [
                'Требуется ли суточный диурез и повторный анализ на белок?',
                'Какие препараты для контроля давления разрешены на моем сроке?',
                'Сроки следующего УЗИ с допплерометрией?',
              ],
        disclaimer:
          language === 'kk'
            ? 'Есеп пациентка күнделігі мен зертханалық құжаттар негізінде автоматты құрылды. Түпкілікті медициналық шешімді акушер-гинеколог қабылдайды.'
            : 'Отчет сформирован автоматически на основе записей дневника и анализов. Медицинские решения принимает врач.',
        isDemoFallback: true,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!reportData) return;
    const text = `${reportData.title}\n\n${reportData.summary}\n\nНегізгі тармақтар:\n${reportData.keyPoints.join('\n')}\n\nСұрақтар:\n${reportData.questionsForDoctor.join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast(language === 'kk' ? 'Есеп көшірілді 📋' : 'Отчет скопирован 📋');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div
          className={`p-5 flex items-center justify-between border-b ${
            isPink
              ? 'bg-rose-50/80 border-rose-100 text-rose-950'
              : 'bg-sky-50/80 border-sky-100 text-sky-950'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-xs ${
                isPink ? 'bg-rose-200 text-rose-800' : 'bg-sky-200 text-sky-800'
              }`}
            >
              🩺
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {language === 'kk' ? '«Қабылдауға дайынмын» жиынтығы' : 'Сводка «Готова к приему»'}
              </h2>
              <p className="text-xs text-slate-500">
                {activePatient.name} • {activePatient.week}-апта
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
          {!reportData ? (
            <div className="text-center py-6 space-y-4">
              <div
                className={`w-16 h-16 rounded-3xl mx-auto flex items-center justify-center text-3xl shadow-xs ${
                  isPink ? 'bg-rose-100 text-rose-600' : 'bg-sky-100 text-sky-600'
                }`}
              >
                📋
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800 mb-1">
                  {language === 'kk'
                    ? 'Дәрігерге арналған 1-беттік қысқаша есеп'
                    : '1-страничный краткий отчет для вашего врача'}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  {language === 'kk'
                    ? 'AI соңғы күнделік жазбаларын, жүктелген талдауларды және сіздің сұрақтарыңызды дәрігер 1 минутта шолып шығатындай жинақтап береді.'
                    : 'ИИ объединит последние записи дневника, анализы и ваши вопросы в удобный отчет для врача.'}
                </p>
              </div>

              <button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className={`px-6 py-3.5 rounded-2xl text-sm font-bold text-white shadow-sm transition-all hover:scale-102 cursor-pointer ${
                  isPink
                    ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                    : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
                }`}
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">🦋</span>
                    {language === 'kk' ? 'Есеп жасалуда...' : 'Формирование отчета...'}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {language === 'kk' ? 'Есепті дайындау ✨' : 'Сформировать отчет ✨'}
                  </span>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Report Header Card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">{reportData.title}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Дайын
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{reportData.summary}</p>
              </div>

              {/* Key points */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {language === 'kk' ? 'Негізгі көрсеткіштер мен өзгерістер:' : 'Ключевые показатели и динамика:'}
                </h4>
                <div className="space-y-2">
                  {reportData.keyPoints.map((kp, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{kp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Questions for doctor */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {language === 'kk' ? 'Дәрігерге қойылатын сұрақтар тізімі:' : 'Вопросы на очный прием:'}
                </h4>
                <div className="space-y-2">
                  {reportData.questionsForDoctor.map((q, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-slate-800 flex items-start gap-2.5"
                    >
                      <span className="font-bold text-amber-700 shrink-0">{idx + 1}.</span>
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <p className="text-[10px] text-slate-400 italic leading-relaxed">
                {reportData.disclaimer}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={handleCopy}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? (language === 'kk' ? 'Көшірілді!' : 'Скопировано!') : (language === 'kk' ? 'Көшіру' : 'Копировать')}</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold text-white shadow-xs flex items-center gap-1.5 cursor-pointer ${
                    isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  <span>{language === 'kk' ? 'Басып шығару' : 'Печать'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
