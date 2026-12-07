import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Language,
  AppTheme,
  UserRole,
  Patient,
  DiaryEntry,
  RiskSignal,
  Appointment,
  PatientTask,
  TimelineMilestone,
  MedicalDocument,
  DecisionLogEntry,
  SupportRequest,
  SharedHusbandTask,
  MaternityBagItem,
  SharingPermissions,
  SignalStatus,
  TaskStatus,
  CalendarPlanItem,
  CalendarPlanCategory,
  CommunityPost,
  CommunityTopic,
  CommunityComment,
  DailyScheduleCard,
  FoodDiaryItem,
  DietaryRestriction,
  SleepRecord,
  Psychologist,
  PsychologistConsultation,
  AudioTrack,
  WeeklyMemory,
  BabyLetter,
  PregnantTab,
} from '../types';
import {
  INITIAL_PATIENTS,
  INITIAL_DIARY_ENTRIES,
  INITIAL_RISK_SIGNALS,
  INITIAL_APPOINTMENTS,
  INITIAL_TASKS,
  INITIAL_TIMELINE,
  INITIAL_DOCUMENTS,
  INITIAL_DECISION_LOGS,
  INITIAL_SUPPORT_REQUESTS,
  INITIAL_SHARED_TASKS,
  INITIAL_MATERNITY_BAG,
  INITIAL_PERMISSIONS,
  INITIAL_CALENDAR_PLANS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_DAILY_SCHEDULE,
  INITIAL_FOOD_DIARY,
  INITIAL_DIETARY_RESTRICTIONS,
  INITIAL_SLEEP_RECORDS,
  INITIAL_PSYCHOLOGISTS,
  INITIAL_PSYCHOLOGIST_CONSULTATIONS,
  INITIAL_AUDIO_TRACKS,
  INITIAL_WEEKLY_MEMORIES,
  INITIAL_BABY_LETTERS,
} from '../mockData';
import { translations } from '../i18n';
import { audioEngine } from '../utils/audioEngine';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  butterfliesEnabled: boolean;
  setButterfliesEnabled: (enabled: boolean) => void;
  t: typeof translations['kk'];
  activePregnantTab: PregnantTab;
  setActivePregnantTab: (tab: PregnantTab) => void;

  // Pregnancy Calculator & Countdown
  pregnancyWeek: number;
  estimatedDueDate: string;
  updatePregnancyCalc: (args: { week?: number; dueDate?: string }) => void;

  // Patients Data
  patients: Patient[];
  selectedPatientId: string;
  setSelectedPatientId: (id: string) => void;
  activePatient: Patient;
  diaryEntries: DiaryEntry[];
  riskSignals: RiskSignal[];
  appointments: Appointment[];
  tasks: PatientTask[];
  timeline: TimelineMilestone[];
  documents: MedicalDocument[];
  decisionLogs: DecisionLogEntry[];
  supportRequests: SupportRequest[];
  sharedTasks: SharedHusbandTask[];
  maternityBag: MaternityBagItem[];
  permissions: SharingPermissions;

  // Calendar Plans
  calendarPlans: CalendarPlanItem[];
  addCalendarPlan: (plan: Omit<CalendarPlanItem, 'id'>) => void;
  toggleCalendarPlanCompleted: (id: string) => void;
  deleteCalendarPlan: (id: string) => void;
  weekNotes: Record<number, string>;
  saveWeekNote: (week: number, note: string) => void;

  // Community
  communityPosts: CommunityPost[];
  addCommunityPost: (post: {
    title: string;
    content: string;
    topic: CommunityTopic;
    postType: 'experience' | 'question';
    authorNickname: string;
  }) => void;
  toggleLikePost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addCommentToPost: (postId: string, text: string, authorNickname: string) => void;
  flagPostForModeration: (postId: string, reason: string) => void;

  // Daily Routine & Schedule
  dailySchedule: DailyScheduleCard[];
  toggleScheduleCompleted: (id: string) => void;
  updateScheduleTime: (id: string, time: string) => void;
  toggleScheduleReminder: (id: string) => void;
  addScheduleCard: (card: Omit<DailyScheduleCard, 'id'>) => void;
  foodDiary: FoodDiaryItem[];
  addFoodDiaryItem: (item: Omit<FoodDiaryItem, 'id'>) => void;
  dietaryRestrictions: DietaryRestriction[];
  addDietaryRestriction: (item: Omit<DietaryRestriction, 'id'>) => void;
  removeDietaryRestriction: (id: string) => void;
  sleepRecords: SleepRecord[];
  addSleepRecord: (rec: Omit<SleepRecord, 'id'>) => void;

  // PRO: Psychologist Module
  psychologists: Psychologist[];
  psychologistConsultations: PsychologistConsultation[];
  bookPsychologistConsultation: (data: {
    psychologistId: string;
    date: string;
    time: string;
    type: 'individual' | 'couple';
    consultationType: 'video' | 'chat';
    topicNote: string;
    isSharedWithHusband: boolean;
  }) => void;
  addPsychologistHomeworkToRoutine: (taskTitle: string) => void;
  updatePsychologistPrivateNote: (consultationId: string, note: string) => void;

  // Free: Calm World Audio Player
  audioTracks: AudioTrack[];
  activeTrack: AudioTrack | null;
  isPlayingAudio: boolean;
  audioVolume: number;
  sleepTimerMinutes: number | null;
  playTrack: (track: AudioTrack) => void;
  pauseTrack: () => void;
  toggleAudioPlay: () => void;
  setAudioVolume: (vol: number) => void;
  setSleepTimer: (minutes: number | null) => void;
  toggleFavoriteTrack: (trackId: string) => void;

  // Free: Baby Memories
  weeklyMemories: Record<number, WeeklyMemory>;
  saveWeeklyMemory: (week: number, data: Partial<WeeklyMemory>) => void;
  deleteWeeklyMemory: (week: number) => void;
  babyLetters: BabyLetter[];
  saveBabyLetter: (letter: Omit<BabyLetter, 'id' | 'date'>) => void;
  deleteBabyLetter: (id: string) => void;
  toggleShareMemoryWithHusband: (week: number) => void;

  // Modals & UI
  isButterflyChatOpen: boolean;
  setIsButterflyChatOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Actions
  addDiaryEntry: (data: {
    mood: DiaryEntry['mood'];
    sleepHours: number;
    rawText: string;
    structured: DiaryEntry['structured'];
  }) => { entry: DiaryEntry; riskSignal?: RiskSignal };
  doctorReviewSignal: (signalId: string, status: SignalStatus, comment?: string) => void;
  doctorScheduleAppointment: (app: Omit<Appointment, 'id' | 'patientId' | 'husbandAttending'>) => void;
  doctorAddRecommendation: (description: string, targetRecordRef: string) => void;
  doctorAddTask: (task: Omit<PatientTask, 'id' | 'patientId'>) => void;
  pregnantShareAppointmentWithHusband: (appointmentId: string, share: boolean) => void;
  husbandConfirmAttending: (appointmentId: string, attending: boolean) => void;
  pregnantCreateSupportRequest: (text: string, category: SupportRequest['category']) => void;
  husbandCompleteSupportRequest: (requestId: string) => void;
  husbandToggleSharedTask: (taskId: string) => void;
  toggleMaternityBagItem: (itemId: string) => void;
  pregnantConfirmDocumentCalendar: (docId: string) => void;
  pregnantUpdatePermissions: (updates: Partial<SharingPermissions>) => void;
  resetDemoData: () => void;
  demoStep: number;
  setDemoStep: (step: number) => void;
  runDemoStep: (stepNumber: number) => void;
}

const STORAGE_KEY = 'ana_360_state_v3';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Roles & Theme
  const [role, setRoleState] = useState<UserRole>('pregnant');
  const [language, setLanguageState] = useState<Language>('kk');
  const [theme, setThemeState] = useState<AppTheme>('pink');
  const [butterfliesEnabled, setButterfliesEnabledState] = useState<boolean>(true);
  const [isButterflyChatOpen, setIsButterflyChatOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [demoStep, setDemoStep] = useState<number>(1);
  const [activePregnantTab, setActivePregnantTab] = useState<PregnantTab>('overview');

  // Pregnancy Calculator
  const [pregnancyWeek, setPregnancyWeek] = useState<number>(28);
  const [estimatedDueDate, setEstimatedDueDate] = useState<string>('2026-06-18');

  // Patients Data
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('pat-1');
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(INITIAL_DIARY_ENTRIES);
  const [riskSignals, setRiskSignals] = useState<RiskSignal[]>(INITIAL_RISK_SIGNALS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [tasks, setTasks] = useState<PatientTask[]>(INITIAL_TASKS);
  const [timeline, setTimeline] = useState<TimelineMilestone[]>(INITIAL_TIMELINE);
  const [documents, setDocuments] = useState<MedicalDocument[]>(INITIAL_DOCUMENTS);
  const [decisionLogs, setDecisionLogs] = useState<DecisionLogEntry[]>(INITIAL_DECISION_LOGS);
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>(INITIAL_SUPPORT_REQUESTS);
  const [sharedTasks, setSharedTasks] = useState<SharedHusbandTask[]>(INITIAL_SHARED_TASKS);
  const [maternityBag, setMaternityBag] = useState<MaternityBagItem[]>(INITIAL_MATERNITY_BAG);
  const [permissions, setPermissions] = useState<SharingPermissions>(INITIAL_PERMISSIONS);

  // Calendar Plans & Routine
  const [calendarPlans, setCalendarPlans] = useState<CalendarPlanItem[]>(INITIAL_CALENDAR_PLANS);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [dailySchedule, setDailySchedule] = useState<DailyScheduleCard[]>(INITIAL_DAILY_SCHEDULE);
  const [foodDiary, setFoodDiary] = useState<FoodDiaryItem[]>(INITIAL_FOOD_DIARY);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<DietaryRestriction[]>(INITIAL_DIETARY_RESTRICTIONS);
  const [sleepRecords, setSleepRecords] = useState<SleepRecord[]>(INITIAL_SLEEP_RECORDS);
  const [weekNotes, setWeekNotes] = useState<Record<number, string>>({
    28: 'Сәби күн сайын белсенді қимылдайды, кешкі серуенге риза!'
  });

  // PRO: Psychologist State
  const [psychologists, setPsychologists] = useState<Psychologist[]>(INITIAL_PSYCHOLOGISTS);
  const [psychologistConsultations, setPsychologistConsultations] = useState<PsychologistConsultation[]>(INITIAL_PSYCHOLOGIST_CONSULTATIONS);

  // Free: Calm World Audio State
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>(INITIAL_AUDIO_TRACKS);
  const [activeTrack, setActiveTrack] = useState<AudioTrack | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioVolume, setAudioVolumeState] = useState<number>(0.7);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);

  // Free: Baby Memories State
  const [weeklyMemories, setWeeklyMemories] = useState<Record<number, WeeklyMemory>>(INITIAL_WEEKLY_MEMORIES);
  const [babyLetters, setBabyLetters] = useState<BabyLetter[]>(INITIAL_BABY_LETTERS);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('ana360_theme');
      if (savedTheme === 'pink' || savedTheme === 'blue') setThemeState(savedTheme);

      const savedLang = localStorage.getItem('ana360_lang');
      if (savedLang === 'kk' || savedLang === 'ru') setLanguageState(savedLang);

      const savedButterflies = localStorage.getItem('ana360_butterflies');
      if (savedButterflies !== null) setButterfliesEnabledState(savedButterflies === 'true');

      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        if (parsed.patients) setPatients(parsed.patients);
        if (parsed.diaryEntries) setDiaryEntries(parsed.diaryEntries);
        if (parsed.riskSignals) setRiskSignals(parsed.riskSignals);
        if (parsed.appointments) setAppointments(parsed.appointments);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.decisionLogs) setDecisionLogs(parsed.decisionLogs);
        if (parsed.supportRequests) setSupportRequests(parsed.supportRequests);
        if (parsed.sharedTasks) setSharedTasks(parsed.sharedTasks);
        if (parsed.maternityBag) setMaternityBag(parsed.maternityBag);
        if (parsed.permissions) setPermissions(parsed.permissions);
        if (parsed.demoStep) setDemoStep(parsed.demoStep);
        if (parsed.pregnancyWeek) setPregnancyWeek(parsed.pregnancyWeek);
        if (parsed.estimatedDueDate) setEstimatedDueDate(parsed.estimatedDueDate);
        if (parsed.calendarPlans) setCalendarPlans(parsed.calendarPlans);
        if (parsed.communityPosts) setCommunityPosts(parsed.communityPosts);
        if (parsed.dailySchedule) setDailySchedule(parsed.dailySchedule);
        if (parsed.foodDiary) setFoodDiary(parsed.foodDiary);
        if (parsed.dietaryRestrictions) setDietaryRestrictions(parsed.dietaryRestrictions);
        if (parsed.sleepRecords) setSleepRecords(parsed.sleepRecords);
        if (parsed.weekNotes) setWeekNotes(parsed.weekNotes);
        if (parsed.psychologistConsultations) setPsychologistConsultations(parsed.psychologistConsultations);
        if (parsed.weeklyMemories) setWeeklyMemories(parsed.weeklyMemories);
        if (parsed.babyLetters) setBabyLetters(parsed.babyLetters);
      }
    } catch (e) {
      console.warn('Could not restore from localStorage:', e);
    }
  }, []);

  // Save to localStorage when state changes
  const persistData = useCallback(() => {
    try {
      const payload = {
        patients,
        diaryEntries,
        riskSignals,
        appointments,
        tasks,
        documents,
        decisionLogs,
        supportRequests,
        sharedTasks,
        maternityBag,
        permissions,
        demoStep,
        pregnancyWeek,
        estimatedDueDate,
        calendarPlans,
        communityPosts,
        dailySchedule,
        foodDiary,
        dietaryRestrictions,
        sleepRecords,
        weekNotes,
        psychologistConsultations,
        weeklyMemories,
        babyLetters,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [
    patients,
    diaryEntries,
    riskSignals,
    appointments,
    tasks,
    documents,
    decisionLogs,
    supportRequests,
    sharedTasks,
    maternityBag,
    permissions,
    demoStep,
    pregnancyWeek,
    estimatedDueDate,
    calendarPlans,
    communityPosts,
    dailySchedule,
    foodDiary,
    dietaryRestrictions,
    sleepRecords,
    weekNotes,
    psychologistConsultations,
    weeklyMemories,
    babyLetters,
  ]);

  useEffect(() => {
    persistData();
  }, [persistData]);

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('ana360_theme', newTheme);
  };

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    localStorage.setItem('ana360_lang', newLang);
  };

  const setButterfliesEnabled = (enabled: boolean) => {
    setButterfliesEnabledState(enabled);
    localStorage.setItem('ana360_butterflies', String(enabled));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const t = translations[language];

  // Pregnancy Calculator Update
  const updatePregnancyCalc = ({ week, dueDate }: { week?: number; dueDate?: string }) => {
    if (week !== undefined) {
      const clampedWeek = Math.min(42, Math.max(1, week));
      setPregnancyWeek(clampedWeek);
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + (40 - clampedWeek) * 7);
      const calculatedDueDate = targetDate.toISOString().split('T')[0];
      setEstimatedDueDate(calculatedDueDate);
      setPatients((prev) =>
        prev.map((p) =>
          p.id === activePatient.id
            ? { ...p, week: clampedWeek, trimester: clampedWeek <= 13 ? 1 : clampedWeek <= 27 ? 2 : 3, dueDate: calculatedDueDate }
            : p
        )
      );
      showToast(language === 'kk' ? `Жүктілік ${clampedWeek}-аптаға жаңартылды 🌸` : `Срок обновлен: ${clampedWeek}-я неделя 🌸`);
    } else if (dueDate) {
      setEstimatedDueDate(dueDate);
      const diffMs = new Date(dueDate).getTime() - new Date().getTime();
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      const calculatedWeek = Math.min(42, Math.max(1, Math.round(40 - diffDays / 7)));
      setPregnancyWeek(calculatedWeek);
      setPatients((prev) =>
        prev.map((p) =>
          p.id === activePatient.id
            ? { ...p, week: calculatedWeek, trimester: calculatedWeek <= 13 ? 1 : calculatedWeek <= 27 ? 2 : 3, dueDate }
            : p
        )
      );
      showToast(language === 'kk' ? `Босану күні ${dueDate} деп сақталды 📅` : `ПДР сохранен на ${dueDate} 📅`);
    }
  };

  // Calendar Plans Actions
  const addCalendarPlan = (plan: Omit<CalendarPlanItem, 'id'>) => {
    const newPlan: CalendarPlanItem = {
      ...plan,
      id: `plan-${Date.now()}`,
    };
    setCalendarPlans((prev) => [newPlan, ...prev]);
    showToast(language === 'kk' ? 'Күнтізбеге жаңа жоспар қосылды 🗓️' : 'Новое событие добавлено в календарь 🗓️');
  };

  const toggleCalendarPlanCompleted = (id: string) => {
    setCalendarPlans((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isCompleted: !p.isCompleted } : p))
    );
  };

  const deleteCalendarPlan = (id: string) => {
    setCalendarPlans((prev) => prev.filter((p) => p.id !== id));
    showToast(language === 'kk' ? 'Жоспар өшірілді' : 'Событие удалено');
  };

  const saveWeekNote = (week: number, note: string) => {
    setWeekNotes((prev) => ({ ...prev, [week]: note }));
    showToast(language === 'kk' ? `${week}-аптаға арналған жазбаңыз сақталды 📝` : `Заметка для ${week}-й недели сохранена 📝`);
  };

  // Community Actions
  const addCommunityPost = (post: {
    title: string;
    content: string;
    topic: CommunityTopic;
    postType: 'experience' | 'question';
    authorNickname: string;
  }) => {
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorNickname: post.authorNickname || 'Анашым_Айсұлу',
      authorWeek: pregnancyWeek,
      title: post.title,
      content: post.content,
      topic: post.topic,
      postType: post.postType,
      likesCount: 1,
      isLiked: false,
      isSaved: false,
      comments: [],
      isFlaggedForModeration: false,
      createdAt: language === 'kk' ? 'Жаңа ғана' : 'Только что',
    };
    setCommunityPosts((prev) => [newPost, ...prev]);
    showToast(language === 'kk' ? 'Жазбаңыз «Аналар ортасында» жарияланды 💗' : 'Ваш пост опубликован в сообществе 💗');
  };

  const toggleLikePost = (postId: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              isLiked: !p.isLiked,
              likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1,
            }
          : p
      )
    );
  };

  const toggleSavePost = (postId: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, isSaved: !p.isSaved } : p
      )
    );
    showToast(language === 'kk' ? 'Сақталғандар тізімі жаңартылды 🔖' : 'Закладки обновлены 🔖');
  };

  const addCommentToPost = (postId: string, text: string, authorNickname: string) => {
    const newComment: CommunityComment = {
      id: `comm-${Date.now()}`,
      authorNickname: authorNickname || 'Анашым_Айсұлу',
      authorWeek: pregnancyWeek,
      text,
      createdAt: language === 'kk' ? 'Жаңа ғана' : 'Только что',
    };
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, comments: [...p.comments, newComment] }
          : p
      )
    );
    showToast(language === 'kk' ? 'Пікіріңіз қосылды 💬' : 'Комментарий добавлен 💬');
  };

  const flagPostForModeration = (postId: string, reason: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, isFlaggedForModeration: true, flagReason: reason }
          : p
      )
    );
    showToast(
      language === 'kk'
        ? 'Шағымыңыз қабылданды. Жазба тексеру үшін модерацияға жолданды 🛡️'
        : 'Жалоба принята. Пост отправлен на модерацию 🛡️'
    );
  };

  // Daily Schedule Actions
  const toggleScheduleCompleted = (id: string) => {
    setDailySchedule((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isCompleted: !c.isCompleted } : c))
    );
  };

  const updateScheduleTime = (id: string, time: string) => {
    setDailySchedule((prev) =>
      prev.map((c) => (c.id === id ? { ...c, time } : c))
    );
    showToast(language === 'kk' ? 'Уақыт жаңартылды ⏰' : 'Время обновлено ⏰');
  };

  const toggleScheduleReminder = (id: string) => {
    setDailySchedule((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, reminderEnabled: !c.reminderEnabled } : c
      )
    );
  };

  const addScheduleCard = (card: Omit<DailyScheduleCard, 'id'>) => {
    const newCard: DailyScheduleCard = {
      ...card,
      id: `sch-${Date.now()}`,
    };
    setDailySchedule((prev) => [...prev, newCard].sort((a, b) => a.time.localeCompare(b.time)));
    showToast(language === 'kk' ? 'Күн тәртібіне жаңа карточка қосылды 📋' : 'Новая карточка добавлена в распорядок 📋');
  };

  // Food Diary Actions
  const addFoodDiaryItem = (item: Omit<FoodDiaryItem, 'id'>) => {
    const newItem: FoodDiaryItem = {
      ...item,
      id: `food-${Date.now()}`,
    };
    setFoodDiary((prev) => [newItem, ...prev]);
    showToast(language === 'kk' ? 'Тағам күнделігіне сақталды 🥗' : 'Запись внесена в дневник питания 🥗');
  };

  const addDietaryRestriction = (item: Omit<DietaryRestriction, 'id'>) => {
    const newItem: DietaryRestriction = {
      ...item,
      id: `dr-${Date.now()}`,
    };
    setDietaryRestrictions((prev) => [...prev, newItem]);
    showToast(language === 'kk' ? 'Шектеу немесе аллергия тізімге қосылды ⚠️' : 'Ограничение добавлено в список ⚠️');
  };

  const removeDietaryRestriction = (id: string) => {
    setDietaryRestrictions((prev) => prev.filter((d) => d.id !== id));
  };

  // Sleep Records Actions
  const addSleepRecord = (rec: Omit<SleepRecord, 'id'>) => {
    const newRec: SleepRecord = {
      ...rec,
      id: `sl-${Date.now()}`,
    };
    setSleepRecords((prev) => [newRec, ...prev]);
    showToast(language === 'kk' ? 'Ұйқы жазбасы тіркелді 🌙' : 'Запись сна сохранена 🌙');
  };

  // --- PRO PSYCHOLOGIST ACTIONS ---
  const bookPsychologistConsultation = (data: {
    psychologistId: string;
    date: string;
    time: string;
    type: 'individual' | 'couple';
    consultationType: 'video' | 'chat';
    topicNote: string;
    isSharedWithHusband: boolean;
  }) => {
    const psy = psychologists.find((p) => p.id === data.psychologistId);
    const psyName = psy ? psy.name : 'Психолог';

    const newConsultation: PsychologistConsultation = {
      id: `pcon-${Date.now()}`,
      patientId: activePatient.id,
      patientName: activePatient.name,
      psychologistId: data.psychologistId,
      psychologistName: psyName,
      date: data.date,
      time: data.time,
      type: data.type,
      consultationType: data.consultationType,
      topicNote: data.topicNote,
      status: 'scheduled',
      homeworkTasks: [
        'Денеге ризашылық білдіру және 10 минуттық тыныс алу',
        'Сезімдер мен ішкі ойларды қағазға түсіру',
      ],
      isSharedWithHusband: data.isSharedWithHusband,
      meetingLink: `https://ana360.kz/session-${Date.now().toString().slice(-4)}`,
    };

    setPsychologistConsultations((prev) => [newConsultation, ...prev]);

    // Mark slot as booked
    setPsychologists((prev) =>
      prev.map((p) =>
        p.id === data.psychologistId
          ? {
              ...p,
              availableSlots: p.availableSlots.map((s) =>
                s.date === data.date && s.time === data.time ? { ...s, isBooked: true } : s
              ),
            }
          : p
      )
    );

    // Also automatically add to personal calendar plans!
    addCalendarPlan({
      date: data.date,
      time: data.time,
      title: `${psyName} — ${data.type === 'couple' ? 'Жұптық кеңес' : 'Жеке кеңес'} (${data.consultationType === 'video' ? 'Бейнеқоңырау' : 'Чат'})`,
      category: 'rest',
      isCompleted: false,
      note: `Тақырып: ${data.topicNote}`,
      doctorApproved: true,
    });

    showToast(
      language === 'kk'
        ? `Психолог қабылдауы сәтті брондалды және күнтізбеңізге қосылды 🌷`
        : `Консультация психолога успешно забронирована и добавлена в календарь 🌷`
    );
  };

  const addPsychologistHomeworkToRoutine = (taskTitle: string) => {
    addScheduleCard({
      title: taskTitle,
      time: '20:30',
      type: 'activity',
      reminderEnabled: true,
      isCompleted: false,
      doctorApprovedNote: 'Психолог ұсынған жаттығу',
      hint: 'Өзіңізге тыныштық сыйлаңыз',
    });
    showToast(
      language === 'kk'
        ? 'Психолог тапсырмасы «Менің күнім» тәртібіне қосылды ✨'
        : 'Задание психолога добавлено в распорядок дня ✨'
    );
  };

  const updatePsychologistPrivateNote = (consultationId: string, note: string) => {
    setPsychologistConsultations((prev) =>
      prev.map((c) => (c.id === consultationId ? { ...c, psychologistPrivateNotes: note } : c))
    );
    showToast(language === 'kk' ? 'Психологтың жеке жазбасы сақталды 🔒' : 'Личная заметка психолога сохранена 🔒');
  };

  // --- CALM WORLD AUDIO ACTIONS ---
  const playTrack = (track: AudioTrack) => {
    setActiveTrack(track);
    setIsPlayingAudio(true);
    audioEngine.play(track.soundType);
  };

  const pauseTrack = () => {
    setIsPlayingAudio(false);
    audioEngine.stop();
  };

  const toggleAudioPlay = () => {
    if (isPlayingAudio) {
      pauseTrack();
    } else if (activeTrack) {
      playTrack(activeTrack);
    } else if (audioTracks.length > 0) {
      playTrack(audioTracks[0]);
    }
  };

  const setAudioVolume = (vol: number) => {
    setAudioVolumeState(vol);
    audioEngine.setVolume(vol);
  };

  const setSleepTimer = (minutes: number | null) => {
    setSleepTimerMinutes(minutes);
    if (minutes !== null) {
      showToast(
        language === 'kk'
          ? `Таймер ${minutes} минутқа орнатылды 🌙`
          : `Таймер сна установлен на ${minutes} минут 🌙`
      );
      setTimeout(() => {
        pauseTrack();
        setSleepTimerMinutes(null);
        showToast(
          language === 'kk'
            ? 'Таймер аяқталды. Тәтті ұйқы тілейміз 🌙'
            : 'Таймер завершен. Спокойного сна 🌙'
        );
      }, minutes * 60 * 1000);
    }
  };

  const toggleFavoriteTrack = (trackId: string) => {
    setAudioTracks((prev) =>
      prev.map((t) => (t.id === trackId ? { ...t, isFavorite: !t.isFavorite } : t))
    );
  };

  // --- BABY MEMORIES ACTIONS ---
  const saveWeeklyMemory = (week: number, data: Partial<WeeklyMemory>) => {
    const now = new Date().toISOString().split('T')[0];
    setWeeklyMemories((prev) => {
      const existing = prev[week] || {
        week,
        title: `${week}-апта естелігі`,
        note: '',
        photoUrls: [],
        mood: '🌸 Бақыт',
        updatedAt: now,
        isSharedWithHusband: false,
      };
      return {
        ...prev,
        [week]: {
          ...existing,
          ...data,
          week,
          updatedAt: now,
        },
      };
    });
    showToast(language === 'kk' ? `${week}-апта естелігі сақталды 💗` : `Воспоминание ${week}-й недели сохранено 💗`);
  };

  const deleteWeeklyMemory = (week: number) => {
    setWeeklyMemories((prev) => {
      const copy = { ...prev };
      delete copy[week];
      return copy;
    });
    showToast(language === 'kk' ? 'Естелік өшірілді' : 'Воспоминание удалено');
  };

  const saveBabyLetter = (letter: Omit<BabyLetter, 'id' | 'date'>) => {
    const newLetter: BabyLetter = {
      ...letter,
      id: `let-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setBabyLetters((prev) => [newLetter, ...prev]);
    showToast(language === 'kk' ? 'Балапанға арналған хат сақталды 💌' : 'Письмо малышу сохранено 💌');
  };

  const deleteBabyLetter = (id: string) => {
    setBabyLetters((prev) => prev.filter((l) => l.id !== id));
    showToast(language === 'kk' ? 'Хат өшірілді' : 'Письмо удалено');
  };

  const toggleShareMemoryWithHusband = (week: number) => {
    setWeeklyMemories((prev) => {
      if (!prev[week]) return prev;
      return {
        ...prev,
        [week]: {
          ...prev[week],
          isSharedWithHusband: !prev[week].isSharedWithHusband,
        },
      };
    });
    showToast(language === 'kk' ? 'Күйеуіңізбен бөлісу мәртебесі жаңартылды 💍' : 'Статус доступа для мужа обновлен 💍');
  };

  // Action: Add Diary Entry
  const addDiaryEntry = (data: {
    mood: DiaryEntry['mood'];
    sleepHours: number;
    rawText: string;
    structured: DiaryEntry['structured'];
  }) => {
    const entryId = `diary-${Date.now()}`;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = now.toISOString().split('T')[0];

    const lowerText = data.rawText.toLowerCase();
    const hasRiskKeywords = lowerText.includes('ісін') || lowerText.includes('қысым') || lowerText.includes('отек') || lowerText.includes('давлен') || lowerText.includes('бас') || lowerText.includes('голов');

    let newSignal: RiskSignal | undefined = undefined;
    if (hasRiskKeywords) {
      newSignal = {
        id: `sig-${Date.now()}`,
        patientId: activePatient.id,
        patientName: activePatient.name,
        timestamp: `${dateStr} ${timeStr}`,
        reason: language === 'kk'
          ? '3-триместрдегі гипертензия және аяқ ісінуі белгілері (Преэклампсия скринингі қажет)'
          : 'Симптомы гипертензии и отеков в 3-м триместре (Требуется скрининг на преэклампсию)',
        sourceNoteText: data.rawText,
        status: 'new',
        severity: 'high',
        isDemoRule: true,
      };
      setRiskSignals((prev) => [newSignal!, ...prev]);
    }

    const newEntry: DiaryEntry = {
      id: entryId,
      patientId: activePatient.id,
      date: dateStr,
      time: timeStr,
      week: pregnancyWeek,
      mood: data.mood,
      sleepHours: data.sleepHours,
      rawText: data.rawText,
      structured: data.structured,
      isConfirmedByMother: true,
      isReviewedByDoctor: false,
      relatedRiskSignalId: newSignal?.id,
    };

    setDiaryEntries((prev) => [newEntry, ...prev]);

    setPatients((prev) =>
      prev.map((p) =>
        p.id === activePatient.id
          ? { ...p, hasActiveSignal: true, unreadMessagesCount: p.unreadMessagesCount + 1 }
          : p
      )
    );

    showToast(
      language === 'kk'
        ? 'Жағдайыңыз күнделікке сақталды және дәрігерге жолданды 📝'
        : 'Запись сохранена в дневник и передана врачу 📝'
    );

    return { entry: newEntry, riskSignal: newSignal };
  };

  // Action: Doctor Review Signal
  const doctorReviewSignal = (signalId: string, status: SignalStatus, comment?: string) => {
    const signal = riskSignals.find((s) => s.id === signalId);
    if (!signal) return;

    setRiskSignals((prev) =>
      prev.map((s) => (s.id === signalId ? { ...s, status, doctorComment: comment || s.doctorComment } : s))
    );

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const logEntry: DecisionLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      doctorId: 'doc-1',
      doctorName: 'Др. Жанар Серікқызы',
      patientId: signal.patientId,
      patientName: signal.patientName,
      actionType: 'review_signal',
      description: language === 'kk'
        ? `Қауіп сигналы мәртебесі: «${status === 'resolved' ? 'Қаралды' : status === 'in_review' ? 'Қаралуда' : 'Жаңа'}» болып жаңартылды. Түсініктеме: ${comment || 'Клиникалық протокол бойынша тексерілуде'}`
        : `Статус сигнала обновлен на: «${status === 'resolved' ? 'Рассмотрен' : status === 'in_review' ? 'На рассмотрении' : 'Новый'}». Комментарий: ${comment || 'Проверяется по клиническому протоколу'}`,
      targetRecordRef: signalId,
    };

    setDecisionLogs((prev) => [logEntry, ...prev]);
    showToast(
      language === 'kk' ? 'Шешім қабылданып, Шешім журналына тіркелді 📋' : 'Решение принято и внесено в журнал аудита 📋'
    );
  };

  // Action: Doctor Schedule Appointment
  const doctorScheduleAppointment = (appData: Omit<Appointment, 'id' | 'patientId' | 'husbandAttending'>) => {
    const newApp: Appointment = {
      ...appData,
      id: `app-${Date.now()}`,
      patientId: activePatient.id,
      husbandAttending: null,
      isSharedWithHusband: permissions.shareAppointments,
    };

    setAppointments((prev) => [newApp, ...prev]);

    // Also add to calendar plans
    addCalendarPlan({
      date: appData.date,
      time: appData.time,
      title: appData.title,
      category: 'appointment',
      isCompleted: false,
      note: appData.purpose,
      doctorApproved: true,
    });

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const logEntry: DecisionLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      doctorId: 'doc-1',
      doctorName: 'Др. Жанар Серікқызы',
      patientId: activePatient.id,
      patientName: activePatient.name,
      actionType: 'schedule_visit',
      description: language === 'kk'
        ? `Жаңа қабылдау тағайындалды: ${appData.title} (${appData.date} сағат ${appData.time})`
        : `Назначен новый прием: ${appData.title} (${appData.date} в ${appData.time})`,
      targetRecordRef: newApp.id,
    };
    setDecisionLogs((prev) => [logEntry, ...prev]);

    showToast(
      language === 'kk'
        ? `Қабылдау белгіленді! Әйел кабинетіне хабарлама түсті 📅`
        : `Прием назначен! Уведомление отправлено беременной 📅`
    );
  };

  // Action: Doctor Add Recommendation
  const doctorAddRecommendation = (description: string, targetRecordRef: string) => {
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const logEntry: DecisionLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      doctorId: 'doc-1',
      doctorName: 'Др. Жанар Серікқызы',
      patientId: activePatient.id,
      patientName: activePatient.name,
      actionType: 'add_recommendation',
      description,
      targetRecordRef,
    };
    setDecisionLogs((prev) => [logEntry, ...prev]);

    const newTask: PatientTask = {
      id: `task-${Date.now()}`,
      patientId: activePatient.id,
      title: description,
      category: 'lifestyle',
      dueDate: now.toISOString().split('T')[0],
      status: 'planned',
      assignedByDoctor: true,
      note: 'Дәрігердің жеке нұсқаулығы',
    };
    setTasks((prev) => [newTask, ...prev]);

    showToast(language === 'kk' ? 'Ұсыныс журналға жазылып, тапсырмаларға қосылды ✅' : 'Рекомендация внесена в журнал и добавлена в задачи ✅');
  };

  // Action: Doctor Add Task
  const doctorAddTask = (taskData: Omit<PatientTask, 'id' | 'patientId'>) => {
    const newTask: PatientTask = {
      ...taskData,
      id: `task-${Date.now()}`,
      patientId: activePatient.id,
    };
    setTasks((prev) => [newTask, ...prev]);

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const logEntry: DecisionLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      doctorId: 'doc-1',
      doctorName: 'Др. Жанар Серікқызы',
      patientId: activePatient.id,
      patientName: activePatient.name,
      actionType: 'add_task',
      description: `Тапсырма тағайындалды: ${taskData.title}`,
      targetRecordRef: newTask.id,
    };
    setDecisionLogs((prev) => [logEntry, ...prev]);
    showToast(language === 'kk' ? 'Жаңа тапсырма қосылды 📌' : 'Новая задача добавлена 📌');
  };

  // Action: Pregnant Share Appointment
  const pregnantShareAppointmentWithHusband = (appointmentId: string, share: boolean) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, isSharedWithHusband: share } : a))
    );
    showToast(
      share
        ? (language === 'kk' ? 'Қабылдау күйеуіңізбен бөлісілді 💌' : 'Прием разделен с мужем 💌')
        : (language === 'kk' ? 'Қабылдауға қолжетімділік алынып тасталды' : 'Доступ к визиту отозван')
    );
  };

  // Action: Husband Confirm Attending
  const husbandConfirmAttending = (appointmentId: string, attending: boolean) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, husbandAttending: attending } : a))
    );
    showToast(
      attending
        ? (language === 'kk' ? 'Рақмет! Сіз қабылдауға бірге баратыныңызды растадыңыз 💚' : 'Спасибо! Вы подтвердили совместный визит к врачу 💚')
        : (language === 'kk' ? 'Қатысудан бас тартылды' : 'Участие отклонено')
    );
  };

  // Action: Pregnant Support Request
  const pregnantCreateSupportRequest = (text: string, category: SupportRequest['category']) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newReq: SupportRequest = {
      id: `req-${Date.now()}`,
      patientId: activePatient.id,
      text,
      category,
      createdAt: `${now.toISOString().split('T')[0]} ${timeStr}`,
      isCompleted: false,
    };
    setSupportRequests((prev) => [newReq, ...prev]);
    showToast(language === 'kk' ? 'Өтініш күйеуіңізге жіберілді 💌' : 'Просьба отправлена мужу 💌');
  };

  // Action: Husband Complete Support Request
  const husbandCompleteSupportRequest = (requestId: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setSupportRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? { ...r, isCompleted: true, completedAt: `${now.toISOString().split('T')[0]} ${timeStr}` }
          : r
      )
    );
    showToast(language === 'kk' ? 'Айсұлудың өтінішін орындадыңыз! Жұбайыңызға көрінеді ✨' : 'Просьба выполнена! Айсулу увидит обновление ✨');
  };

  // Action: Husband Toggle Shared Task
  const husbandToggleSharedTask = (taskId: string) => {
    setSharedTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  // Action: Toggle Maternity Bag
  const toggleMaternityBagItem = (itemId: string) => {
    setMaternityBag((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, isChecked: !i.isChecked } : i))
    );
  };

  // Action: Pregnant Confirm Document Calendar Addition
  const pregnantConfirmDocumentCalendar = (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId ? { ...d, isAddedToCalendar: true, calendarConfirmationPending: false } : d
      )
    );
    const doc = documents.find((d) => d.id === docId);
    if (doc) {
      addCalendarPlan({
        date: '2026-04-08',
        time: '11:00',
        title: `${doc.title} бойынша қайталама тексеру`,
        category: 'appointment',
        isCompleted: false,
        note: doc.explanation.summary,
        doctorApproved: true,
      });
    }
    showToast(language === 'kk' ? 'Құжат тексеруі расталып, күнтізбеге қосылды 🗓️' : 'Контроль по документу подтвержден и добавлен в календарь 🗓️');
  };

  // Action: Update Sharing Permissions
  const pregnantUpdatePermissions = (updates: Partial<SharingPermissions>) => {
    setPermissions((prev) => ({ ...prev, ...updates }));
    showToast(language === 'kk' ? 'Құпиялылық және бөлісу баптаулары сақталды 🔒' : 'Настройки приватности обновлены 🔒');
  };

  // Action: Reset Demo Data
  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    audioEngine.stop();
    setIsPlayingAudio(false);
    setActiveTrack(null);
    setPatients(INITIAL_PATIENTS);
    setSelectedPatientId('pat-1');
    setPregnancyWeek(28);
    setEstimatedDueDate('2026-06-18');
    setDiaryEntries(INITIAL_DIARY_ENTRIES);
    setRiskSignals(INITIAL_RISK_SIGNALS);
    setAppointments(INITIAL_APPOINTMENTS);
    setTasks(INITIAL_TASKS);
    setTimeline(INITIAL_TIMELINE);
    setDocuments(INITIAL_DOCUMENTS);
    setDecisionLogs(INITIAL_DECISION_LOGS);
    setSupportRequests(INITIAL_SUPPORT_REQUESTS);
    setSharedTasks(INITIAL_SHARED_TASKS);
    setMaternityBag(INITIAL_MATERNITY_BAG);
    setPermissions(INITIAL_PERMISSIONS);
    setCalendarPlans(INITIAL_CALENDAR_PLANS);
    setCommunityPosts(INITIAL_COMMUNITY_POSTS);
    setDailySchedule(INITIAL_DAILY_SCHEDULE);
    setFoodDiary(INITIAL_FOOD_DIARY);
    setDietaryRestrictions(INITIAL_DIETARY_RESTRICTIONS);
    setSleepRecords(INITIAL_SLEEP_RECORDS);
    setPsychologists(INITIAL_PSYCHOLOGISTS);
    setPsychologistConsultations(INITIAL_PSYCHOLOGIST_CONSULTATIONS);
    setAudioTracks(INITIAL_AUDIO_TRACKS);
    setWeeklyMemories(INITIAL_WEEKLY_MEMORIES);
    setBabyLetters(INITIAL_BABY_LETTERS);
    setWeekNotes({
      28: 'Сәби күн сайын белсенді қимылдайды, кешкі серуенге риза!'
    });
    setDemoStep(1);
    setRoleState('pregnant');
    showToast(t.header.resetSuccess);
  };

  // Automated / Guided Scenario Step runner
  const runDemoStep = (stepNumber: number) => {
    setDemoStep(stepNumber);
    switch (stepNumber) {
      case 1:
        setRoleState('pregnant');
        break;
      case 2:
        setRoleState('doctor');
        break;
      case 3:
        setRoleState('doctor');
        break;
      case 4:
        setRoleState('pregnant');
        break;
      case 5:
        setRoleState('pregnant');
        break;
      case 6:
        setRoleState('husband');
        break;
      case 7:
        setRoleState('pregnant');
        break;
      default:
        break;
    }
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole: setRoleState,
        language,
        setLanguage,
        theme,
        setTheme,
        butterfliesEnabled,
        setButterfliesEnabled,
        t,
        activePregnantTab,
        setActivePregnantTab,
        pregnancyWeek,
        estimatedDueDate,
        updatePregnancyCalc,
        patients,
        selectedPatientId,
        setSelectedPatientId,
        activePatient,
        diaryEntries,
        riskSignals,
        appointments,
        tasks,
        timeline,
        documents,
        decisionLogs,
        supportRequests,
        sharedTasks,
        maternityBag,
        permissions,
        calendarPlans,
        addCalendarPlan,
        toggleCalendarPlanCompleted,
        deleteCalendarPlan,
        weekNotes,
        saveWeekNote,
        communityPosts,
        addCommunityPost,
        toggleLikePost,
        toggleSavePost,
        addCommentToPost,
        flagPostForModeration,
        dailySchedule,
        toggleScheduleCompleted,
        updateScheduleTime,
        toggleScheduleReminder,
        addScheduleCard,
        foodDiary,
        addFoodDiaryItem,
        dietaryRestrictions,
        addDietaryRestriction,
        removeDietaryRestriction,
        sleepRecords,
        addSleepRecord,
        psychologists,
        psychologistConsultations,
        bookPsychologistConsultation,
        addPsychologistHomeworkToRoutine,
        updatePsychologistPrivateNote,
        audioTracks,
        activeTrack,
        isPlayingAudio,
        audioVolume,
        sleepTimerMinutes,
        playTrack,
        pauseTrack,
        toggleAudioPlay,
        setAudioVolume,
        setSleepTimer,
        toggleFavoriteTrack,
        weeklyMemories,
        saveWeeklyMemory,
        deleteWeeklyMemory,
        babyLetters,
        saveBabyLetter,
        deleteBabyLetter,
        toggleShareMemoryWithHusband,
        isButterflyChatOpen,
        setIsButterflyChatOpen,
        toastMessage,
        showToast,
        addDiaryEntry,
        doctorReviewSignal,
        doctorScheduleAppointment,
        doctorAddRecommendation,
        doctorAddTask,
        pregnantShareAppointmentWithHusband,
        husbandConfirmAttending,
        pregnantCreateSupportRequest,
        husbandCompleteSupportRequest,
        husbandToggleSharedTask,
        toggleMaternityBagItem,
        pregnantConfirmDocumentCalendar,
        pregnantUpdatePermissions,
        resetDemoData,
        demoStep,
        setDemoStep,
        runDemoStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
