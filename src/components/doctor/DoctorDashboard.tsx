import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Stethoscope,
  Search,
  Filter,
  AlertTriangle,
  Calendar,
  Clock,
  CheckCircle2,
  FileText,
  User,
  Plus,
  Send,
  History,
  Activity,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Check,
} from 'lucide-react';
import { SignalStatus, Patient } from '../../types';

export const DoctorDashboard: React.FC = () => {
  const {
    patients,
    selectedPatientId,
    setSelectedPatientId,
    activePatient,
    diaryEntries,
    riskSignals,
    appointments,
    tasks,
    documents,
    decisionLogs,
    doctorReviewSignal,
    doctorScheduleAppointment,
    doctorAddRecommendation,
    doctorAddTask,
    theme,
    language,
    t,
    setDemoStep,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'signals' | 'trimester3' | 'today'>('all');

  // Doctor action form states
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showRecModal, setShowRecModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedSignalToReview, setSelectedSignalToReview] = useState<string | null>(null);
  const [doctorSignalComment, setDoctorSignalComment] = useState('');

  // Schedule visit form
  const [visitDate, setVisitDate] = useState('2026-04-03');
  const [visitTime, setVisitTime] = useState('14:00');
  const [visitTitle, setVisitTitle] = useState('Шұғыл консультация: Қан қысымы және преэклампсия бақылауы');
  const [visitPurpose, setVisitPurpose] = useState('Жағдай күнделігіндегі бас айналу, ісіну және қан қысымы бойынша қарау');

  // Recommendation form
  const [recText, setRecText] = useState('Қан қысымын күніне 3 рет өлшеп жазу, сұйықтық балансын қадағалау, магне В6 қабылдау');

  // Task form
  const [taskTitle, setTaskTitle] = useState('Жалпы зәр талдауын (белокқа) қайта тапсыру');
  const [taskDueDate, setTaskDueDate] = useState('2026-04-03');

  const isPink = theme === 'pink';

  // Filter patients
  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.iin.includes(searchQuery);

    if (!matchesSearch) return false;

    if (filterType === 'signals') return p.hasActiveSignal;
    if (filterType === 'trimester3') return p.trimester === 3;
    if (filterType === 'today') return p.unreadMessagesCount > 0;
    return true;
  });

  // Signals for active patient
  const patientSignals = riskSignals.filter((s) => s.patientId === activePatient.id);

  // Diary for active patient
  const patientDiary = diaryEntries.filter((d) => d.patientId === activePatient.id);

  // Appointments for active patient
  const patientAppointments = appointments.filter((a) => a.patientId === activePatient.id);

  // Tasks for active patient
  const patientTasks = tasks.filter((t) => t.patientId === activePatient.id);

  // Audit logs for active patient
  const patientLogs = decisionLogs.filter((l) => l.patientId === activePatient.id);

  const handleReviewSignalSubmit = (status: SignalStatus) => {
    if (!selectedSignalToReview) return;
    doctorReviewSignal(selectedSignalToReview, status, doctorSignalComment);
    setSelectedSignalToReview(null);
    setDoctorSignalComment('');
    // Advance to Step 3 in main demo
    setDemoStep(3);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doctorScheduleAppointment({
      title: visitTitle,
      doctorName: 'Др. Жанар Серікқызы',
      specialty: 'Жоғары санатты акушер-гинеколог',
      date: visitDate,
      time: visitTime,
      location: '№1 Перинаталдық орталық, 112-кабинет',
      status: 'urgent',
      isSharedWithHusband: true,
      purpose: visitPurpose,
      preparationNotes: 'Қан қысымы күнделігін өзіңізбен ала келіңіз',
    });
    setShowScheduleModal(false);
    // Advance demo step to Step 4 (Wife receives alert)
    setDemoStep(4);
  };

  const handleRecSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recText.trim()) return;
    doctorAddRecommendation(recText.trim(), 'active-patient-rec');
    setShowRecModal(false);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    doctorAddTask({
      title: taskTitle.trim(),
      category: 'analysis',
      dueDate: taskDueDate,
      status: 'planned',
      assignedByDoctor: true,
      note: 'Дәрігердің жедел тағайындауы',
    });
    setShowTaskModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Doctor Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-2xs ${
              isPink ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
            }`}
          >
            🩺
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-800">{t.doctor.title}</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Кезекшілікте
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">{t.doctor.doctorBadge}</p>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowScheduleModal(true)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold text-white shadow-xs flex items-center gap-1.5 transition-all hover:scale-102 cursor-pointer ${
              isPink
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
                : 'bg-sky-500 hover:bg-sky-600 shadow-sky-200'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.doctor.scheduleVisit}</span>
          </button>

          <button
            onClick={() => setShowRecModal(true)}
            className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.doctor.addRec}</span>
          </button>

          <button
            onClick={() => setShowTaskModal(true)}
            className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.doctor.addTask}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left = Patients List, Right = Selected Patient Chart & Triage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 Cols): Patient List with Search & Filter */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800">
                {t.doctor.patientListTitle} ({filteredPatients.length})
              </h2>
              <span className="text-[11px] text-slate-400">Синтетикалық тізім</span>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.doctor.searchPlaceholder}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'all', label: t.doctor.filterAll },
                { id: 'signals', label: t.doctor.filterSignals },
                { id: 'trimester3', label: t.doctor.filterTrimester3 },
                { id: 'today', label: t.doctor.filterToday },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterType(f.id as typeof filterType)}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
                    filterType === f.id
                      ? isPink
                        ? 'bg-rose-500 text-white shadow-2xs'
                        : 'bg-sky-500 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Patient Cards List */}
            <div className="space-y-2 pt-1 max-h-[600px] overflow-y-auto pr-1">
              {filteredPatients.map((patient) => {
                const isSelected = patient.id === selectedPatientId;
                return (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatientId(patient.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? isPink
                          ? 'bg-rose-50/90 border-rose-400 ring-2 ring-rose-200 shadow-2xs'
                          : 'bg-sky-50/90 border-sky-400 ring-2 ring-sky-200 shadow-2xs'
                        : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-800">
                          {patient.name}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                          {patient.week}-апта
                        </span>
                      </div>
                      {patient.hasActiveSignal && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 animate-pulse flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-600" />
                          <span>Сигнал</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                      <span>ЖСН: {patient.iin}</span>
                      <span className="font-medium">Босану: {patient.dueDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Patient Chart, Triage Signals, Decision Log */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient Card Top Info */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-sm ${
                    isPink ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {activePatient.avatarSeed.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold text-slate-800">
                      {activePatient.name} ({activePatient.age} жаста)
                    </h2>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {activePatient.week}-апта • {activePatient.trimester}-триместр
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Қан тобы: {activePatient.bloodType} • Есепке тұрған күні: {activePatient.registrationDate}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1 rounded-full self-start ${
                  activePatient.riskLevel === 'high'
                    ? 'bg-rose-100 text-rose-800'
                    : activePatient.riskLevel === 'moderate'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                Қауіп тобы: {activePatient.riskLevel === 'high' ? 'Жоғары' : activePatient.riskLevel === 'moderate' ? 'Орташа' : 'Төмен'}
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Босану мерзімі</p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-0.5">{activePatient.dueDate}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Күнделік жазбалары</p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-0.5">{patientDiary.length} жазба</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Қабылдаулар</p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-0.5">{patientAppointments.length} жоспарланған</p>
              </div>
            </div>
          </div>

          {/* Clinical Risk Signals (AI Triage) Section */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h3 className="font-extrabold text-base text-slate-800">
                  {t.doctor.signalsTitle}
                </h3>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {patientSignals.length} белсенді сигнал
              </span>
            </div>

            {/* Safety Disclaimer Banner (Mandatory as per prompt!) */}
            <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[11px]">{t.doctor.signalDisclaimer}</p>
              </div>
            </div>

            {/* Signal cards */}
            <div className="space-y-3">
              {patientSignals.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  Бұл пациентка бойынша белсенді қауіп сигналдары тіркелмеген.
                </p>
              ) : (
                patientSignals.map((signal) => (
                  <div
                    key={signal.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-slate-800">
                          {signal.reason}
                        </span>
                      </div>
                      {/* Text status tag (Not just color!) */}
                      <span
                        className={`text-xs font-extrabold px-3 py-1 rounded-full self-start ${
                          signal.status === 'new'
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : signal.status === 'in_review'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        }`}
                      >
                        Мәртебесі: {t.doctor.signalStatus[signal.status]}
                      </span>
                    </div>

                    {/* Source Note from Pregnant Woman */}
                    <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-700">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Бастапқы жазба ({signal.timestamp}):
                      </p>
                      <p className="italic">«{signal.sourceNoteText}»</p>
                    </div>

                    {signal.doctorComment && (
                      <div className="p-2.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs text-blue-900">
                        <span className="font-bold">Дәрігер түсініктемесі:</span> {signal.doctorComment}
                      </div>
                    )}

                    {/* Action buttons for signal */}
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200/60">
                      <button
                        onClick={() => {
                          setSelectedSignalToReview(signal.id);
                          setDoctorSignalComment('Қан қысымы күнделігі бақылауға алынды, жедел қарау тағайындалды');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-2xs cursor-pointer ${
                          isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                        }`}
                      >
                        Сигналды қарау және шешім қабылдау
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Decision Review Modal / Inline Box */}
          {selectedSignalToReview && (
            <div className="p-4 bg-white rounded-3xl border-2 border-rose-300 shadow-md space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                  Дәрігер шешімін Шешім журналына тіркеу:
                </h4>
                <button
                  onClick={() => setSelectedSignalToReview(null)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Болдырмау
                </button>
              </div>
              <textarea
                rows={2}
                value={doctorSignalComment}
                onChange={(e) => setDoctorSignalComment(e.target.value)}
                placeholder="Клиникалық шешім түсініктемесін жазыңыз..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-400"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => handleReviewSignalSubmit('in_review')}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 cursor-pointer"
                >
                  «Қаралуда» деп белгілеу
                </button>
                <button
                  onClick={() => handleReviewSignalSubmit('resolved')}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs cursor-pointer"
                >
                  «Қаралды» деп сақтау ✓
                </button>
              </div>
            </div>
          )}

          {/* Patient Diary Notes */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
                <span>📝</span>
                <span>Пациентка күнделігі</span>
              </h3>
              <span className="text-xs text-slate-400">{patientDiary.length} жазба</span>
            </div>

            <div className="space-y-3">
              {patientDiary.map((d) => (
                <div
                  key={d.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>{d.date} сағат {d.time} ({d.week}-апта)</span>
                    <span className="font-normal text-slate-500">Көңіл күй: {d.mood}</span>
                  </div>
                  <p className="italic text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200">
                    «{d.rawText}»
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div>
                      <span className="font-bold text-slate-500">Шағым:</span> {d.structured.complaint}
                    </div>
                    <div>
                      <span className="font-bold text-slate-500">Сұрақ:</span> {d.structured.doctorQuestion}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Immutable Decision Audit Log (Шешім журналы) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-slate-600" />
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">
                    {t.doctor.decisionLog}
                  </h3>
                  <p className="text-[11px] text-slate-500">{t.doctor.decisionLogSub}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {patientLogs.length} шешім
              </span>
            </div>

            <div className="space-y-2.5">
              {patientLogs.length === 0 ? (
                <p className="text-xs text-slate-400 italic">Әзірге шешім жазбалары жоқ</p>
              ) : (
                patientLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 flex items-start gap-3 text-xs"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-800">
                          {log.doctorName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{log.description}</p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Target Ref: {log.targetRecordRef}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: Schedule Visit */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-500" />
              <span>Қабылдау белгілеу: {activePatient.name}</span>
            </h3>

            <form onSubmit={handleScheduleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Қабылдау атауы:</label>
                <input
                  type="text"
                  value={visitTitle}
                  onChange={(e) => setVisitTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Күні:</label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Уақыты:</label>
                  <input
                    type="time"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Мақсаты:</label>
                <textarea
                  rows={2}
                  value={visitPurpose}
                  onChange={(e) => setVisitPurpose(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-bold"
                >
                  Болдырмау
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-white font-bold shadow-xs cursor-pointer ${
                    isPink ? 'bg-rose-500 hover:bg-rose-600' : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  Қабылдауды бекіту
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Add Recommendation */}
      {showRecModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-800">
              Ұсыныс жазу: {activePatient.name}
            </h3>
            <form onSubmit={handleRecSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Дәрігер ұсынысы:</label>
                <textarea
                  rows={3}
                  value={recText}
                  onChange={(e) => setRecText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowRecModal(false)}
                  className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-bold"
                >
                  Болдырмау
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold"
                >
                  Журналға сақтау
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Add Task */}
      {showTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-150 w-full max-w-md p-6 space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-800">
              Тапсырма қосу: {activePatient.name}
            </h3>
            <form onSubmit={handleTaskSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Тапсырма мазмұны:</label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Мерзімі:</label>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100 font-bold"
                >
                  Болдырмау
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold"
                >
                  Тапсырманы енгізу
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
