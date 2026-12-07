import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Heart, Send, Sparkles } from 'lucide-react';
import { SupportRequest } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportRequestModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { pregnantCreateSupportRequest, language, theme } = useApp();
  const [category, setCategory] = useState<SupportRequest['category']>('walk');
  const [text, setText] = useState<string>('Кешке бірге саябақта 30 минут серуендеп, таза ауа жұтайықшы 🌳');

  if (!isOpen) return null;

  const isPink = theme === 'pink';

  const categories: { id: SupportRequest['category']; label: string; icon: string; defaultText: string }[] = [
    {
      id: 'walk',
      label: language === 'kk' ? 'Серуендеу' : 'Прогулка',
      icon: '🌳',
      defaultText: language === 'kk' ? 'Кешке саябақта бірге серуендеп, тыныс алайықшы' : 'Давай вечером прогуляемся в парке на свежем воздухе',
    },
    {
      id: 'massage',
      label: language === 'kk' ? 'Массаж' : 'Массаж',
      icon: '💆‍♀️',
      defaultText: language === 'kk' ? 'Иық пен бел тұсымды 10 минут жеңіл уқалап бере аласың ба?' : 'Сможешь сделать легкий массаж плеч и поясницы?',
    },
    {
      id: 'pharmacy',
      label: language === 'kk' ? 'Дәріхана' : 'Аптека',
      icon: '💊',
      defaultText: language === 'kk' ? 'Дәріханадан дәрігер жазып берген магний дәруменін ала салшы' : 'Купи, пожалуйста, магний в аптеке по рецепту врача',
    },
    {
      id: 'groceries',
      label: language === 'kk' ? 'Дүкен' : 'Продукты',
      icon: '🥑',
      defaultText: language === 'kk' ? 'Дүкеннен балғын жасыл алма мен грек жаңғағын ала келесің бе?' : 'Купи свежих зеленых яблок и грецких орехов к чаю',
    },
    {
      id: 'emotional',
      label: language === 'kk' ? 'Жылулық' : 'Объятия',
      icon: '💖',
      defaultText: language === 'kk' ? 'Бүгін сәбиіміз екеумізге сенің жылы сөзің мен құшағың өте қажет!' : 'Нам с малышом сегодня очень нужны твои теплые объятия!',
    },
  ];

  const handleSelectCategory = (cat: typeof categories[0]) => {
    setCategory(cat.id);
    setText(cat.defaultText);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    pregnantCreateSupportRequest(text.trim(), category);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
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
              💌
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">
                {language === 'kk' ? 'Күйеуіме өтініш жолдау' : 'Просьба о заботе мужу'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'kk' ? 'Ержанға хабарлама жіберіледі' : 'Сообщение для Ержана'}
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

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
              {language === 'kk' ? 'Өтініш түрі:' : 'Категория просьбы:'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    category === cat.id
                      ? isPink
                        ? 'bg-rose-100/90 border-rose-400 text-rose-900 shadow-2xs ring-1 ring-rose-400'
                        : 'bg-sky-100/90 border-sky-400 text-sky-900 shadow-2xs ring-1 ring-sky-400'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-lg block mb-0.5">{cat.icon}</span>
                  <span className="text-xs font-bold">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
              {language === 'kk' ? 'Хабарлама мәтіні:' : 'Текст сообщения:'}
            </label>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 px-4 rounded-2xl text-xs font-bold text-white flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
              isPink
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>{language === 'kk' ? 'Ержанға жіберу' : 'Отправить Ержану'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
