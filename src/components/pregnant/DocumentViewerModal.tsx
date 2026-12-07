import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, CheckCircle2, AlertTriangle, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { MedicalDocument } from '../../types';

interface Props {
  document: MedicalDocument | null;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<Props> = ({ document: doc, onClose }) => {
  const { pregnantConfirmDocumentCalendar, language, theme } = useApp();

  if (!doc) return null;

  const isPink = theme === 'pink';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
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
              📄
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-800">{doc.title}</h2>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    doc.explanation.isNormal
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {doc.explanation.isNormal
                    ? (language === 'kk' ? 'Қалыпты' : 'В норме')
                    : (language === 'kk' ? 'Бақылауды қажет етеді' : 'Требует контроля')}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {doc.labName} • {doc.date}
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

        {/* Side-by-side: Original document vs AI explanation */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Original Document text */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-slate-500" />
                    {language === 'kk' ? 'Құжаттың түпнұсқасы (Зертхана)' : 'Оригинал документа (Лаборатория)'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">ID: {doc.id}</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[180px]">
                  {doc.originalText}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {language === 'kk'
                    ? 'Электрондық қолтаңбамен расталған медициналық нәтиже'
                    : 'Результат подтвержден электронной подписью'}
                </span>
              </div>
            </div>

            {/* Right: AI Structured Explanation */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-1 pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="text-sm">✨</span>
                  {language === 'kk' ? 'Түсіндірме және дәрігер бағасы' : 'Пояснение и оценка врача'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  AI Анализ
                </span>
              </div>

              {/* Summary */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Қысқаша мәні:' : 'Краткая суть:'}
                </h4>
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  {doc.explanation.summary}
                </p>
              </div>

              {/* Clinical note */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-700 mb-1">
                  {language === 'kk' ? 'Клиникалық қорытынды:' : 'Клинический вывод:'}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {doc.explanation.doctorAssessment}
                </p>
              </div>

              {/* Recommended actions */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {language === 'kk' ? 'Ұсынылатын қадамдар:' : 'Рекомендуемые действия:'}
                </h4>
                <div className="space-y-1.5">
                  {doc.explanation.recommendedActions.map((rec, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-center gap-2"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calendar addition confirmation */}
              <div className="pt-2">
                {doc.isAddedToCalendar ? (
                  <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center gap-2 text-emerald-800 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {language === 'kk'
                        ? 'Бұл талдау бойынша бақылау күнтізбеге қосылды'
                        : 'Контроль по данному документу уже в календаре'}
                    </span>
                  </div>
                ) : (
                  <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-3">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-amber-900">
                          {language === 'kk'
                            ? 'Күнтізбеге қосу үшін растау талап етіледі'
                            : 'Требуется подтверждение для внесения в календарь'}
                        </p>
                        <p className="text-[11px] text-amber-700 mt-0.5 leading-relaxed">
                          {language === 'kk'
                            ? 'Автоматты шығарылған қайталама тексеру күні сіз растағанға дейін күнтізбеге қосылмайды.'
                            : 'Автоматически извлеченные сроки контроля не попадут в календарь без вашего согласия.'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        pregnantConfirmDocumentCalendar(doc.id);
                        onClose();
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white shadow-xs flex items-center justify-center gap-2 cursor-pointer ${
                        isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{language === 'kk' ? 'Растап, күнтізбеге қосу' : 'Подтвердить и внести в календарь'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
