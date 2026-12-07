import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, ChevronRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const DemoWalkthroughBanner: React.FC = () => {
  const { demoStep, runDemoStep, theme, language, t } = useApp();
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const isPink = theme === 'pink';

  const steps = [
    { num: 1, title: language === 'kk' ? 'Әйел жазады' : 'Запись женщины', role: 'pregnant', desc: language === 'kk' ? 'Күнделікке жазу' : 'Запись в дневник' },
    { num: 2, title: language === 'kk' ? 'Дәрігерде сигнал' : 'Сигнал у врача', role: 'doctor', desc: language === 'kk' ? 'AI Триаж' : 'AI Триаж' },
    { num: 3, title: language === 'kk' ? 'Дәрігер шешімі' : 'Решение врача', role: 'doctor', desc: language === 'kk' ? 'Қабылдау & Журнал' : 'Прием & Журнал' },
    { num: 4, title: language === 'kk' ? 'Әйелге хабар' : 'Оповещение', role: 'pregnant', desc: language === 'kk' ? 'Күнтізбе жаңарды' : 'Календарь обновлен' },
    { num: 5, title: language === 'kk' ? 'Күйеуімен бөлісу' : 'Доступ мужу', role: 'pregnant', desc: language === 'kk' ? 'Рұқсат берілді' : 'Доступ открыт' },
    { num: 6, title: language === 'kk' ? 'Күйеуі: «Бірге барамын»' : 'Муж: «Пойду вместе»', role: 'husband', desc: language === 'kk' ? 'Растау' : 'Подтверждение' },
    { num: 7, title: language === 'kk' ? 'Растау әйелге көрінді' : 'Видно женщине', role: 'pregnant', desc: language === 'kk' ? 'Тізбек аяқталды 💚' : 'Цепочка замкнута 💚' },
  ];

  return (
    <div className="bg-white/90 border-b border-slate-200/70 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPink ? 'bg-rose-400' : 'bg-sky-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isPink ? 'bg-rose-500' : 'bg-sky-500'}`}></span>
            </span>
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {t.demoScenario.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <span>{isExpanded ? (language === 'kk' ? 'Жасыру' : 'Свернуть') : (language === 'kk' ? 'Ашу' : 'Развернуть')}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-1 overflow-x-auto pb-1 scrollbar-none">
            {steps.map((st, idx) => {
              const isCurrent = demoStep === st.num;
              const isPast = demoStep > st.num;

              return (
                <React.Fragment key={st.num}>
                  <button
                    onClick={() => runDemoStep(st.num)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-left transition-all shrink-0 cursor-pointer ${
                      isCurrent
                        ? isPink
                          ? 'bg-rose-100/90 text-rose-900 ring-1 ring-rose-400/50 shadow-2xs'
                          : 'bg-sky-100/90 text-sky-900 ring-1 ring-sky-400/50 shadow-2xs'
                        : isPast
                        ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? isPink
                              ? 'bg-rose-500 text-white'
                              : 'bg-sky-500 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {st.num}
                      </span>
                    )}
                    <div className="leading-tight">
                      <p className="text-xs font-bold whitespace-nowrap">{st.title}</p>
                      <p className="text-[10px] opacity-75 whitespace-nowrap">{st.desc}</p>
                    </div>
                  </button>
                  {idx < steps.length - 1 && (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0 mx-0.5" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
