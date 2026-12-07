import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Package,
  ShieldAlert,
  Users,
  Check,
  Sparkles,
  MapPin,
  ListTodo,
  ExternalLink,
} from 'lucide-react';
import babyMoonImg from '../../assets/images/cute_baby_moon_1793723965077.jpg';

export const HusbandDashboard: React.FC = () => {
  const {
    activePatient,
    appointments,
    supportRequests,
    sharedTasks,
    maternityBag,
    permissions,
    husbandConfirmAttending,
    husbandCompleteSupportRequest,
    husbandToggleSharedTask,
    toggleMaternityBagItem,
    theme,
    language,
    t,
    setDemoStep,
  } = useApp();

  const isPink = theme === 'pink';

  // Shared appointments only (if permission granted)
  const sharedAppointments = permissions.shareAppointments
    ? appointments.filter((a) => a.isSharedWithHusband)
    : [];

  // Filter support requests
  const visibleSupportRequests = permissions.shareSupportRequests
    ? supportRequests
    : [];

  // Filter shared tasks
  const visibleSharedTasks = permissions.shareTasks ? sharedTasks : [];

  // Filter maternity bag
  const visibleMaternityBag = permissions.shareMaternityBag ? maternityBag : [];

  const handleAttendClick = (appId: string) => {
    husbandConfirmAttending(appId, true);
    // Advance to Step 7 in main demo
    setDemoStep(7);
  };

  return (
    <div className="space-y-6">
      {/* Husband Greeting & Baby Header */}
      <div
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 shadow-sm border transition-all duration-300 ${
          isPink
            ? 'bg-linear-to-br from-rose-50/80 via-amber-50/40 to-pink-50/60 border-rose-150'
            : 'bg-linear-to-br from-sky-50/80 via-indigo-50/40 to-blue-50/60 border-sky-150'
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold bg-white/80 shadow-2xs border border-white text-slate-700">
              <span className="text-sm">💍</span>
              <span>{t.husband.linkStatus}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
              {t.husband.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {t.husband.subtitle}
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="text-xs bg-white/90 border border-slate-200/80 rounded-2xl px-4 py-2 font-bold text-slate-700 shadow-2xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Айсұлу: {activePatient.week}-апта • Бақытты күту кезеңі</span>
              </div>
            </div>
          </div>

          {/* Right Baby Artwork */}
          <div className="relative shrink-0 flex flex-col items-center">
            <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white animate-cloud-pulse">
              <img
                src={babyMoonImg}
                alt="Айды құшақтаған сәби"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/30 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2 text-center text-white text-[11px] font-bold backdrop-blur-xs bg-black/20 rounded-xl py-0.5 px-2">
                {language === 'kk' ? 'Әкесінің мақтанышы 🌙' : 'Папина гордость 🌙'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strict Privacy Notice Banner */}
      <div className="p-4 bg-slate-100 rounded-3xl border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-slate-800">{t.husband.privacyNotice}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            {language === 'kk'
              ? 'Айсұлу өзі рұқсат берген ақпараттарды ғана көре аласыз. Егер жұбайыңыз рұқсатын өшірсе, тиісті блоктар автоматты түрде жабылады.'
              : 'Отображаются только разделы, одобренные Айсулу. При отзыве разрешений данные автоматически скрываются.'}
          </p>
        </div>
      </div>

      {/* Main Grid for Husband: Left = Appointments & Support, Right = Tasks, Bag, Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (6 Cols): Shared Appointments & Support Requests */}
        <div className="lg:col-span-6 space-y-6">
          {/* Shared Appointments */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-base text-slate-800">
                  {t.husband.sharedVisits}
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {sharedAppointments.length} қабылдау
              </span>
            </div>

            {!permissions.shareAppointments ? (
              <div className="p-6 bg-slate-50 rounded-2xl text-center text-xs text-slate-400 italic">
                {language === 'kk'
                  ? 'Айсұлу қабылдау күндерімен бөлісу рұқсатын уақытша өшірді'
                  : 'Айсулу временно отключила доступ к визитам'}
              </div>
            ) : sharedAppointments.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Бөлісілген қабылдаулар жоқ</p>
            ) : (
              <div className="space-y-3">
                {sharedAppointments.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-800">{app.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {app.doctorName} • {app.specialty}
                        </p>
                      </div>
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 self-start">
                        {app.date} • {app.time}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{app.location}</span>
                    </div>

                    <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-xs text-slate-600">
                      <span className="font-bold text-slate-700">Мақсаты:</span> {app.purpose}
                    </div>

                    {/* Husband "Бірге барамын" Confirmation Button (Step 6 in main demo!) */}
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Сіздің қатысуыңыз:</span>
                      {app.husbandAttending === true ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>{t.husband.attendingConfirmed} 💚</span>
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAttendClick(app.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold text-white shadow-xs flex items-center gap-1.5 transition-all hover:scale-102 cursor-pointer ${
                            isPink
                              ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'
                              : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                          <span>{t.husband.attendingBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Support Requests from Wife */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                <h3 className="font-extrabold text-base text-slate-800">
                  {t.husband.supportRequests}
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {visibleSupportRequests.length} өтініш
              </span>
            </div>

            {!permissions.shareSupportRequests ? (
              <div className="p-6 bg-slate-50 rounded-2xl text-center text-xs text-slate-400 italic">
                {language === 'kk'
                  ? 'Өтініштер рұқсаты уақытша өшірулі'
                  : 'Доступ к просьбам временно отключен'}
              </div>
            ) : visibleSupportRequests.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Әзірге өтініштер жоқ</p>
            ) : (
              <div className="space-y-3">
                {visibleSupportRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      req.isCompleted
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                        : 'bg-slate-50/80 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-base">
                          {req.category === 'walk'
                            ? '🌳'
                            : req.category === 'massage'
                            ? '💆‍♀️'
                            : req.category === 'pharmacy'
                            ? '💊'
                            : req.category === 'groceries'
                            ? '🥑'
                            : '💖'}
                        </span>
                        <p className={`text-xs sm:text-sm font-bold ${req.isCompleted ? 'line-through opacity-70' : ''}`}>
                          {req.text}
                        </p>
                      </div>
                      <p className="text-[10px] text-slate-400">{req.createdAt}</p>
                    </div>

                    {req.isCompleted ? (
                      <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-xl shrink-0">
                        Орындалды ✓
                      </span>
                    ) : (
                      <button
                        onClick={() => husbandCompleteSupportRequest(req.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-2xs shrink-0 cursor-pointer ${
                          isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                        }`}
                      >
                        {t.husband.doneBtn}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (6 Cols): Shared Tasks, Maternity Bag, Partner Tips */}
        <div className="lg:col-span-6 space-y-6">
          {/* Shared Tasks with "Орындадым" button */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-amber-500" />
                <h3 className="font-extrabold text-base text-slate-800">
                  {t.husband.sharedTasks}
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {visibleSharedTasks.filter((t) => t.isCompleted).length} / {visibleSharedTasks.length} орындалды
              </span>
            </div>

            {!permissions.shareTasks ? (
              <div className="p-6 bg-slate-50 rounded-2xl text-center text-xs text-slate-400 italic">
                Ортақ тапсырмалар рұқсаты өшірулі
              </div>
            ) : (
              <div className="space-y-2.5">
                {visibleSharedTasks.map((st) => (
                  <div
                    key={st.id}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      st.isCompleted
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                        : 'bg-slate-50/70 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => husbandToggleSharedTask(st.id)}
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center cursor-pointer ${
                          st.isCompleted
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {st.isCompleted && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <span className={`text-xs font-bold ${st.isCompleted ? 'line-through opacity-70' : ''}`}>
                        {st.title}
                      </span>
                    </div>

                    <button
                      onClick={() => husbandToggleSharedTask(st.id)}
                      className={`text-xs font-bold px-2.5 py-1 rounded-xl transition-colors cursor-pointer ${
                        st.isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {st.isCompleted ? 'Орындалды' : 'Орындадым'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Maternity Bag & Docs Checklist */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-500" />
                <h3 className="font-extrabold text-base text-slate-800">
                  {t.husband.maternityBag}
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {visibleMaternityBag.filter((i) => i.isChecked).length} / {visibleMaternityBag.length} дайын
              </span>
            </div>

            {!permissions.shareMaternityBag ? (
              <div className="p-6 bg-slate-50 rounded-2xl text-center text-xs text-slate-400 italic">
                Перзентхана сөмкесіне қолжетімділік өшірулі
              </div>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {visibleMaternityBag.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleMaternityBagItem(item.id)}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs cursor-pointer transition-all ${
                      item.isChecked
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                          item.isChecked
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {item.isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span className={item.isChecked ? 'line-through opacity-70' : ''}>
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {item.recommendedWeek}-аптаға
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Week 28 Partner Advice Card */}
          <div
            className={`p-6 rounded-3xl border shadow-xs space-y-3 ${
              isPink
                ? 'bg-linear-to-br from-rose-50 to-pink-50 border-rose-200 text-rose-950'
                : 'bg-linear-to-br from-sky-50 to-indigo-50 border-sky-200 text-sky-950'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">💡</span>
              <h4 className="font-extrabold text-sm text-slate-800">
                {t.husband.partnerTips}
              </h4>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>
                  <strong>Сәби сіздің даусыңызды таниды:</strong> 28-аптада балапанның есту жүйесі толық қалыптасқан. Қарнына жақын отырып сөйлесу байланысты нығайтады.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>
                  <strong>Ісіну мен шаршауды жеңілдету:</strong> Айсұлуға аяқтарын сәл көтеріп жатуға көмектесіп, жеңіл массаж жасаңыз.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>
                  <strong>Дәрігер қабылдауына еріп бару:</strong> УДЗ-де баланы бірге көру әйеліңізге зор психологиялық қолдау сыйлайды.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
