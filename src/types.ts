export type Language = 'kk' | 'ru';
export type AppTheme = 'pink' | 'blue';
export type UserRole = 'pregnant' | 'doctor' | 'husband' | 'psychologist';
export type PregnantTab =
  | 'overview'
  | 'calendar'
  | 'routine'
  | 'community'
  | 'psychologist'
  | 'calm'
  | 'memories'
  | 'journey'
  | 'diary'
  | 'documents'
  | 'privacy';

export type SignalStatus = 'new' | 'in_review' | 'resolved';
export type TaskStatus = 'completed' | 'planned' | 'overdue';

export interface Patient {
  id: string;
  name: string;
  age: number;
  week: number;
  trimester: 1 | 2 | 3;
  dueDate: string;
  registrationDate: string;
  bloodType: string;
  riskLevel: 'low' | 'moderate' | 'high';
  doctorName: string;
  unreadMessagesCount: number;
  hasActiveSignal: boolean;
  avatarSeed: string;
  phone: string;
  iin: string;
}

export interface DiaryEntry {
  id: string;
  patientId: string;
  date: string;
  time: string;
  week: number;
  mood: 'great' | 'calm' | 'tired' | 'anxious' | 'pain';
  sleepHours: number;
  rawText: string;
  structured: {
    complaint: string;
    onset: string;
    doctorQuestion: string;
    potentialRiskNotice?: string;
  };
  isConfirmedByMother: boolean;
  isReviewedByDoctor: boolean;
  relatedRiskSignalId?: string;
}

export interface RiskSignal {
  id: string;
  patientId: string;
  patientName: string;
  timestamp: string;
  reason: string;
  sourceNoteText: string;
  status: SignalStatus;
  severity: 'mild' | 'moderate' | 'high';
  doctorComment?: string;
  isDemoRule: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  title: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  status: 'scheduled' | 'completed' | 'urgent';
  isSharedWithHusband: boolean;
  husbandAttending: boolean | null; // true: "Бірге барамын", false: "Бармаймын", null: undecided
  purpose: string;
  preparationNotes?: string;
}

export interface PatientTask {
  id: string;
  patientId: string;
  title: string;
  category: 'analysis' | 'ultrasound' | 'medication' | 'lifestyle';
  dueDate: string;
  status: TaskStatus;
  assignedByDoctor: boolean;
  note?: string;
}

export interface TimelineMilestone {
  id: string;
  week: number;
  trimester: 1 | 2 | 3;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  dateRange: string;
  recommendedVisits: string[];
  mandatoryTests: string[];
}

export interface MedicalDocument {
  id: string;
  patientId: string;
  title: string;
  type: 'ultrasound' | 'blood_test' | 'urine_test' | 'genetic_screening' | 'doctor_summary';
  date: string;
  labName: string;
  originalText: string;
  explanation: {
    summary: string;
    doctorAssessment: string;
    recommendedActions: string[];
    isNormal: boolean;
  };
  isAddedToCalendar: boolean;
  calendarConfirmationPending: boolean;
}

export interface DecisionLogEntry {
  id: string;
  timestamp: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  actionType: 'schedule_visit' | 'add_recommendation' | 'add_task' | 'review_signal' | 'urgent_note';
  description: string;
  targetRecordRef: string;
}

export interface SupportRequest {
  id: string;
  patientId: string;
  text: string;
  category: 'massage' | 'pharmacy' | 'walk' | 'groceries' | 'emotional';
  createdAt: string;
  isCompleted: boolean;
  completedAt?: string;
}

export interface SharedHusbandTask {
  id: string;
  patientId: string;
  title: string;
  assignedDate: string;
  isCompleted: boolean;
  category: 'logistics' | 'prep' | 'baby_gear' | 'docs';
}

export interface MaternityBagItem {
  id: string;
  category: 'mom' | 'baby' | 'docs';
  name: string;
  isChecked: boolean;
  recommendedWeek: number;
  hint?: string;
}

export interface SharingPermissions {
  shareAppointments: boolean;
  shareSupportRequests: boolean;
  shareTasks: boolean;
  shareMaternityBag: boolean;
  inviteCode: string;
  isHusbandLinked: boolean;
}

// --- NEW TYPES FOR THE 3 REQUESTED MODULES ---

// 1. Pregnancy Calendar & Plan items
export type CalendarPlanCategory = 'appointment' | 'nutrition' | 'rest' | 'personal';

export interface CalendarPlanItem {
  id: string;
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  category: CalendarPlanCategory;
  isCompleted: boolean;
  note?: string;
  doctorApproved?: boolean;
}

export interface WeekDevelopmentInfo {
  week: number;
  trimester: 1 | 2 | 3;
  babyFruit: string;
  babyWeight: string;
  babyLength: string;
  babyDevelopment: string;
  maternalChanges: string;
  medicalChecks: string[];
  personalNotes?: string;
}

// 2. Community («Аналар ортасы»)
export type CommunityTopic =
  | 'weeks'
  | 'nutrition'
  | 'sleep'
  | 'mood'
  | 'hospital';

export interface CommunityComment {
  id: string;
  authorNickname: string;
  authorWeek: number;
  text: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  authorNickname: string;
  authorWeek: number;
  title: string;
  content: string;
  topic: CommunityTopic;
  postType: 'experience' | 'question';
  likesCount: number;
  isLiked: boolean;
  isSaved: boolean;
  comments: CommunityComment[];
  isFlaggedForModeration: boolean;
  flagReason?: string;
  createdAt: string;
}

// 3. My Day («Менің күнім» — Жеке күн тәртібі)
export type ScheduleCardType =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'snack'
  | 'rest'
  | 'bedtime_prep'
  | 'activity'
  | 'personal';

export interface DailyScheduleCard {
  id: string;
  type: ScheduleCardType;
  title: string;
  time: string;
  reminderEnabled: boolean;
  isCompleted: boolean;
  doctorApprovedNote?: string;
  hint?: string;
}

export interface FoodDiaryItem {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  mealName: string;
  notes?: string;
  time: string;
}

export interface DietaryRestriction {
  id: string;
  name: string;
  type: 'allergy' | 'doctor_restriction' | 'personal_preference';
  notes?: string;
}

export interface SleepRecord {
  id: string;
  date: string; // YYYY-MM-DD
  bedtime: string;
  wakeTime: string;
  totalHours: number;
  quality: 'good' | 'normal' | 'interrupted';
  note?: string;
}

// 4. PRO Psychologist Module
export interface PsychologistSlot {
  id: string;
  date: string;
  time: string;
  isBooked: boolean;
}

export interface Psychologist {
  id: string;
  name: string;
  title: string;
  photoUrl: string;
  education: string;
  experienceYears: number;
  languages: string[];
  priceKzt: number;
  rating: number;
  reviewsCount: number;
  bio: string;
  availableSlots: PsychologistSlot[];
}

export interface PsychologistConsultation {
  id: string;
  patientId: string;
  patientName: string;
  psychologistId: string;
  psychologistName: string;
  date: string;
  time: string;
  type: 'individual' | 'couple';
  consultationType: 'video' | 'chat';
  topicNote: string; // "Не туралы сөйлескім келеді?"
  status: 'scheduled' | 'in_progress' | 'completed';
  homeworkTasks: string[];
  psychologistPrivateNotes?: string;
  isSharedWithHusband: boolean;
  meetingLink?: string;
}

// 5. Calm World («Тыныштық әлемі») Audio Player
export type AudioCategory = 'sleep' | 'nature' | 'rest' | 'baby';

export interface AudioTrack {
  id: string;
  title: string;
  category: AudioCategory;
  subtitle: string;
  duration: string;
  isFavorite: boolean;
  soundType: 'lullaby' | 'rain' | 'ocean' | 'piano' | 'harp' | 'forest';
}

// 6. Baby Memories («Балапанымның естеліктері»)
export interface WeeklyMemory {
  week: number;
  title?: string;
  note?: string;
  photoUrls: string[];
  mood?: string;
  updatedAt: string;
  isSharedWithHusband: boolean;
}

export interface BabyLetter {
  id: string;
  week: number;
  title: string;
  promptTopic: string;
  content: string;
  date: string;
  audioUrl?: string;
  audioDuration?: string;
  photoUrl?: string;
  isSharedWithHusband: boolean;
}

export interface MemoryAlbumConfig {
  title: string;
  babyDedication: string;
  coverTheme: 'pink' | 'blue' | 'classic';
  includeAllWeeks: boolean;
  includeAllLetters: boolean;
}

