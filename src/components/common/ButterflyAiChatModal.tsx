import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Send, Sparkles, AlertCircle, Bot, User } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'butterfly' | 'user';
  text: string;
  time: string;
  isDemoFallback?: boolean;
}

export const ButterflyAiChatModal: React.FC = () => {
  const { isButterflyChatOpen, setIsButterflyChatOpen, theme, language, activePatient } = useApp();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'butterfly',
      text:
        language === 'kk'
          ? `Сәлем, Айсұлу анашым! 🦋 Мен сенің жүктілік серігіңмін. Қазір сенде ${activePatient.week}-апта. Көңіл-күйің, демалысың немесе күнделікті күтімің туралы сұрағың бар ма? Мен әрдайым қолдауға дайынмын!`
          : `Здравствуй, Айсулу! 🦋 Я твоя бабочка-помощница. Сейчас идет ${activePatient.week}-я неделя. Есть ли у тебя вопросы по отдыху, эмоциям или повседневному уходу? Я всегда рядом, чтобы поддержать!`,
      time: 'Қазір',
    },
  ]);

  if (!isButterflyChatOpen) return null;

  const isPink = theme === 'pink';

  const quickPrompts = language === 'kk'
    ? [
        '28-аптада сәби қандай болады?',
        'Аяғым ісінгенде не істеу керек?',
        'Күйеуіме қалай өтініш білдірсем болады?',
        'Перзентхана сөмкесіне не саламын?',
      ]
    : [
        'Какой малыш на 28-й неделе?',
        'Что делать при отеках ног?',
        'Как попросить мужа о помощи?',
        'Что положить в сумку в роддом?',
      ];

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      time: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/butterfly-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          week: activePatient.week,
          lang: language,
        }),
      });

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'butterfly',
        text: data.answer,
        time: timeStr,
        isDemoFallback: data.isDemoFallback,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      // Deterministic client fallback
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'butterfly',
        text:
          language === 'kk'
            ? `Сәбиің сенің жылуыңды сезеді 🦋 28-аптада жиі демалып, суды жеткілікті ішкен жөн. Егер қандай да бір физикалық ауырсыну немесе қан қысымы мазаласа, міндетті түрде дәрігеріңіз Др. Жанар Серікқызына хабарласыңыз!`
            : `Малыш чувствует вашу заботу 🦋 На 28-й неделе важно отдыхать и пить чистую воду. При любых тревожных симптомах или подъеме давления обязательно обратитесь к вашему врачу!`,
        time: timeStr,
        isDemoFallback: true,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-lg flex flex-col max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div
          className={`p-4 flex items-center justify-between border-b ${
            isPink
              ? 'bg-linear-to-r from-rose-50 via-pink-50 to-rose-50 border-rose-100 text-rose-950'
              : 'bg-linear-to-r from-sky-50 via-indigo-50 to-sky-50 border-sky-100 text-sky-950'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                isPink ? 'bg-rose-200 text-rose-800' : 'bg-sky-200 text-sky-800'
              }`}
            >
              🦋
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-slate-800">
                  {language === 'kk' ? 'Көбелек AI — АНА Көмекші' : 'Бабочка AI — Помощница АНА'}
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isPink ? 'bg-rose-200 text-rose-800' : 'bg-sky-200 text-sky-800'
                  }`}
                >
                  Демо AI
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'kk'
                  ? 'Жылы сөздер, күтім кеңестері және тыныштық'
                  : 'Теплые слова, советы по уходу и спокойствие'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsButterflyChatOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Safety Disclaimer Banner */}
        <div className="bg-amber-50 border-b border-amber-100 px-4 py-2 flex items-center gap-2 text-amber-800 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>
            {language === 'kk'
              ? 'AI диагноз қоймайды және дәрі тағайындамайды. Барлық шешімдерді дәрігер қабылдайды.'
              : 'ИИ не ставит диагноз и не назначает лекарства. Все решения принимает врач.'}
          </span>
        </div>

        {/* Chat message list */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
          {messages.map((m) => {
            const isBot = m.sender === 'butterfly';
            return (
              <div
                key={m.id}
                className={`flex gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
              >
                {isBot && (
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-sm ${
                      isPink ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
                    }`}
                  >
                    🦋
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs ${
                    isBot
                      ? 'bg-white text-slate-800 border border-slate-150'
                      : isPink
                      ? 'bg-rose-500 text-white'
                      : 'bg-sky-500 text-white'
                  }`}
                >
                  <p>{m.text}</p>
                  <div
                    className={`text-[10px] mt-1 flex items-center justify-between gap-2 ${
                      isBot ? 'text-slate-400' : 'text-white/80'
                    }`}
                  >
                    <span>{m.time}</span>
                    {m.isDemoFallback && (
                      <span className="italic text-[9px]">Демо жауап</span>
                    )}
                  </div>
                </div>
                {!isBot && (
                  <div className="w-7 h-7 rounded-xl bg-slate-200 flex items-center justify-center shrink-0 text-xs font-bold text-slate-700">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 pl-9">
              <span className="inline-block animate-spin">🦋</span>
              <span>{language === 'kk' ? 'Көбелек жауап дайындап жатыр...' : 'Бабочка готовит ответ...'}</span>
            </div>
          )}
        </div>

        {/* Quick prompt suggestions */}
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              onClick={() => handleSend(qp)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input box */}
        <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              language === 'kk'
                ? 'Көбелекке сұрақ қойыңыз...'
                : 'Задайте вопрос бабочке...'
            }
            className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim() || isLoading}
            className={`p-2.5 rounded-2xl text-white font-bold transition-all disabled:opacity-40 cursor-pointer ${
              isPink
                ? 'bg-rose-500 hover:bg-rose-600'
                : 'bg-sky-500 hover:bg-sky-600'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
