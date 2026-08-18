// ---------------------------------------------------------------------------
// InterviewIQ — mock data layer
// Every page consumes typed data from here. Replace with real API calls later.
// ---------------------------------------------------------------------------

/* ── User profile & gamification ─────────────────────────────────────────── */

export interface UserProfile {
  name: string;
  level: number;
  levelLabel: string;
  xp: number;
  xpToNext: number;
  streak: number;
  readinessScore: number;
  dailyGoalPct: number;
}

export const USER_PROFILE: UserProfile = {
  name: "Alex",
  level: 4,
  levelLabel: "Interview Ready",
  xp: 1240,
  xpToNext: 1600,
  streak: 7,
  readinessScore: 78,
  dailyGoalPct: 80,
};

/* ── Readiness breakdown ─────────────────────────────────────────────────── */

export interface ReadinessMetric {
  key: string;
  label: string;
  score: number;
}

export const READINESS_BREAKDOWN: ReadinessMetric[] = [
  { key: "content", label: "Content", score: 81 },
  { key: "communication", label: "Communication", score: 72 },
  { key: "technical", label: "Technical Depth", score: 84 },
  { key: "delivery", label: "Delivery", score: 67 },
  { key: "vocabulary", label: "Vocabulary", score: 71 },
  { key: "camera", label: "Camera Engagement", score: 76 },
];

/* ── Today's mission ─────────────────────────────────────────────────────── */

export interface MissionTask {
  id: string;
  label: string;
  completed: boolean;
}

export interface TodaysMission {
  timeTarget: number; // minutes
  xpEarned: number;
  tasks: MissionTask[];
}

export const TODAYS_MISSION: TodaysMission = {
  timeTarget: 15,
  xpEarned: 45,
  tasks: [
    { id: "star-drill", label: "Complete 1 STAR drill", completed: true },
    { id: "vocab", label: "Practice vocabulary", completed: false },
    { id: "fillers", label: "Reduce filler words", completed: false },
    { id: "speaking", label: "Complete 1 speaking drill", completed: false },
  ],
};

/* ── Interviewer personas ────────────────────────────────────────────────── */

export interface InterviewerPersona {
  id: string;
  name: string;
  role: string;
  style: string;
  color: string;
}

export const INTERVIEWER_PERSONAS: InterviewerPersona[] = [
  { id: "friendly", name: "Friendly HR", role: "HR Manager", style: "Warm and encouraging", color: "var(--success)" },
  { id: "technical", name: "Technical Lead", role: "Senior Engineer", style: "Detail-oriented", color: "var(--primary)" },
  { id: "skeptical", name: "Skeptical Interviewer", role: "Hiring Manager", style: "Challenges claims", color: "var(--warning)" },
  { id: "stress", name: "Stress Interviewer", role: "VP Engineering", style: "Fast-paced pressure", color: "var(--destructive)" },
];

/* ── Interview types ─────────────────────────────────────────────────────── */

export interface InterviewType {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export const INTERVIEW_TYPES: InterviewType[] = [
  { id: "hr", label: "HR", description: "Culture fit, motivation, salary", icon: "👥" },
  { id: "technical", label: "Technical", description: "System design, coding concepts", icon: "⚙️" },
  { id: "behavioural", label: "Behavioural", description: "STAR stories, leadership, conflict", icon: "🎯" },
  { id: "mixed", label: "Mixed", description: "Combination of all types", icon: "🔀" },
];

/* ── Live metrics ────────────────────────────────────────────────────────── */

export interface LiveMetric {
  key: string;
  label: string;
  value: string | number;
  unit?: string;
  status: "stable" | "improving" | "declining" | "warning";
}

export const LIVE_METRICS: LiveMetric[] = [
  { key: "wpm", label: "WPM", value: 143, status: "stable" },
  { key: "fillers", label: "Fillers", value: 3, status: "improving" },
  { key: "camera", label: "Camera Engagement", value: "76%", status: "stable" },
  { key: "voice", label: "Voice Energy", value: "Stable", status: "stable" },
  { key: "delivery", label: "Delivery", value: "Stable", status: "stable" },
];

/* ── Coach alerts ────────────────────────────────────────────────────────── */

export interface CoachAlert {
  id: string;
  icon: string;
  message: string;
  type: "warning" | "info" | "success";
}

export const COACH_ALERTS: CoachAlert[] = [
  { id: "posture-1", icon: "⚠", message: "SIT UPRIGHT", type: "warning" },
  { id: "head-1", icon: "⚠", message: "YOUR HEAD IS TILTED DOWN", type: "warning" },
  { id: "camera-1", icon: "👀", message: "LOOK TOWARD THE CAMERA", type: "info" },
  { id: "center-1", icon: "↔", message: "CENTER YOUR POSTURE", type: "warning" },
];

/* ── Interview result ────────────────────────────────────────────────────── */

export interface ResultBreakdown {
  label: string;
  key: string;
  score: number;
}

export interface InterviewResult {
  overallScore: number;
  breakdown: ResultBreakdown[];
}

export const INTERVIEW_RESULT: InterviewResult = {
  overallScore: 76,
  breakdown: [
    { label: "Content", key: "content", score: 81 },
    { label: "Delivery", key: "delivery", score: 67 },
    { label: "Technical", key: "technical", score: 84 },
    { label: "Communication", key: "communication", score: 62 },
    { label: "Vocabulary", key: "vocabulary", score: 71 },
    { label: "Non-Verbal", key: "nonverbal", score: 68 },
  ],
};

/* ── Biggest risks ───────────────────────────────────────────────────────── */

export interface BiggestRisk {
  rank: number;
  title: string;
  evidence: string;
  detail: string;
  drill: string;
}

export const BIGGEST_RISKS: BiggestRisk[] = [
  {
    rank: 1,
    title: "EXCESSIVE FILLERS",
    evidence: "14 fillers detected",
    detail: "7 occurred during answer openings",
    drill: "Replace fillers with a one-second intentional pause.",
  },
  {
    rank: 2,
    title: "WEAK STAR STRUCTURE",
    evidence: "Results missing in 3 behavioural answers",
    detail: "Situation and Task were strong, but Result was absent",
    drill: "End every behavioural answer with a measurable outcome.",
  },
  {
    rank: 3,
    title: "DELIVERY INSTABILITY",
    evidence: "Delivery became less stable during technical questions",
    detail: "Speaking rate increased 40% during Q3 and Q4",
    drill: "Practice 60-second timed technical answers.",
  },
];

/* ── Vocabulary ──────────────────────────────────────────────────────────── */

export interface VocabWord {
  word: string;
  count: number;
}

export interface VocabUpgrade {
  basic: string;
  alternatives: string[];
  mastered: boolean;
}

export interface TodaysWord {
  word: string;
  definition: string;
  usage: string;
  xp: number;
  learned: boolean;
}

export const MOST_USED_WORDS: VocabWord[] = [
  { word: "good", count: 6 },
  { word: "basically", count: 5 },
  { word: "worked", count: 4 },
  { word: "thing", count: 3 },
];

export const VOCAB_UPGRADES: VocabUpgrade[] = [
  { basic: "good", alternatives: ["effective", "measurable", "impactful"], mastered: false },
  { basic: "made", alternatives: ["developed", "implemented"], mastered: false },
  { basic: "worked on", alternatives: ["analysed", "engineered", "developed"], mastered: true },
  { basic: "looked at", alternatives: ["evaluated", "analysed", "investigated"], mastered: false },
];

export const TODAYS_WORDS: TodaysWord[] = [
  { word: "quantifiable", definition: "Able to be measured or counted", usage: "The impact was quantifiable — we reduced latency by 40%.", xp: 10, learned: true },
  { word: "orchestrated", definition: "Arranged or coordinated a complex operation", usage: "I orchestrated the migration across three teams.", xp: 10, learned: false },
  { word: "iterated", definition: "Repeated a process to improve", usage: "We iterated on the design based on user feedback.", xp: 10, learned: false },
  { word: "synthesized", definition: "Combined elements into a coherent whole", usage: "I synthesized data from five sources into one report.", xp: 10, learned: false },
  { word: "scalable", definition: "Capable of being expanded", usage: "The architecture was designed to be scalable from day one.", xp: 10, learned: false },
];

/* ── Skill progress ──────────────────────────────────────────────────────── */

export interface SkillProgress {
  key: string;
  label: string;
  level: number;
  maxLevel: number;
  progress: number; // 0-100
  unlocked: boolean;
}

export const SKILL_PROGRESS: SkillProgress[] = [
  { key: "communication", label: "Communication", level: 4, maxLevel: 5, progress: 80, unlocked: true },
  { key: "star", label: "STAR", level: 3, maxLevel: 5, progress: 60, unlocked: true },
  { key: "technical", label: "Technical Depth", level: 4, maxLevel: 5, progress: 90, unlocked: true },
  { key: "vocabulary", label: "Vocabulary", level: 2, maxLevel: 5, progress: 50, unlocked: true },
  { key: "delivery", label: "Delivery", level: 3, maxLevel: 5, progress: 70, unlocked: true },
  { key: "camera", label: "Camera Engagement", level: 4, maxLevel: 5, progress: 80, unlocked: true },
];

/* ── Badges ───────────────────────────────────────────────────────────────── */

export interface BadgeData {
  id: string;
  icon: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export const BADGES: BadgeData[] = [
  { id: "filler-fighter", icon: "🏆", title: "Filler Fighter", description: "Reduce fillers below 5 per answer", earned: true, earnedDate: "Aug 15" },
  { id: "star-master", icon: "🏆", title: "STAR Master", description: "Complete 10 STAR drills", earned: true, earnedDate: "Aug 12" },
  { id: "camera-champion", icon: "🏆", title: "Camera Champion", description: "Maintain 80%+ camera engagement", earned: false },
  { id: "evidence-expert", icon: "🏆", title: "Evidence Expert", description: "Support all claims with data", earned: false },
  { id: "vocab-boost", icon: "🏆", title: "Vocabulary Boost", description: "Master 20 professional words", earned: false },
  { id: "streak-7", icon: "🔥", title: "Week Warrior", description: "7-day practice streak", earned: true, earnedDate: "Today" },
];

/* ── Interview DNA ───────────────────────────────────────────────────────── */

export interface DNAMetric {
  axis: string;
  value: number;
}

export interface SWOTItem {
  text: string;
}

export interface InterviewDNA {
  radarMetrics: DNAMetric[];
  aiProfile: string;
  strengths: SWOTItem[];
  weaknesses: SWOTItem[];
  opportunities: SWOTItem[];
  threats: SWOTItem[];
}

export const INTERVIEW_DNA: InterviewDNA = {
  radarMetrics: [
    { axis: "Technical Depth", value: 84 },
    { axis: "Communication", value: 72 },
    { axis: "Answer Structure", value: 68 },
    { axis: "Delivery Stability", value: 67 },
    { axis: "Vocabulary", value: 71 },
    { axis: "Evidence Quality", value: 75 },
    { axis: "Engagement", value: 76 },
  ],
  aiProfile: "Strong technical communicator with weak pressure stability. Excels at explaining complex concepts but loses composure during rapid follow-up questions. Vocabulary is adequate but could be more precise.",
  strengths: [
    { text: "Clear technical explanations with concrete examples" },
    { text: "Strong STAR structure in behavioural answers" },
    { text: "Good camera presence and eye contact" },
  ],
  weaknesses: [
    { text: "Filler word frequency increases under pressure" },
    { text: "Tends to rush through Result section of STAR answers" },
    { text: "Voice energy drops in longer answers" },
  ],
  opportunities: [
    { text: "Vocabulary upgrade would elevate professional impression" },
    { text: "Claim defense practice would strengthen technical credibility" },
    { text: "Pause discipline would improve delivery stability" },
  ],
  threats: [
    { text: "Pressure interviews may expose delivery instability" },
    { text: "Unsupported claims risk credibility with skeptical interviewers" },
    { text: "Rushing could cause important details to be missed" },
  ],
};

/* ── Delivery & engagement analysis ──────────────────────────────────────── */

export interface DeliveryTimelinePoint {
  question: string;
  label: string;
  engagement: number;
  energy: number;
  hesitation: number;
  stability: number;
  status: "stable" | "engaged" | "hesitant" | "low-energy" | "recovered";
}

export const DELIVERY_TIMELINE_FULL: DeliveryTimelinePoint[] = [
  { question: "Q1", label: "Warm-up", engagement: 72, energy: 68, hesitation: 15, stability: 75, status: "stable" },
  { question: "Q2", label: "Behavioural", engagement: 81, energy: 76, hesitation: 12, stability: 78, status: "engaged" },
  { question: "Q3", label: "Technical", engagement: 58, energy: 52, hesitation: 34, stability: 55, status: "hesitant" },
  { question: "Q4", label: "Behavioural", engagement: 45, energy: 44, hesitation: 28, stability: 48, status: "low-energy" },
  { question: "Q5", label: "Closing", engagement: 78, energy: 72, hesitation: 10, stability: 80, status: "recovered" },
];

/* ── Replay markers ──────────────────────────────────────────────────────── */

export interface ReplayMarker {
  timestamp: string;
  seconds: number;
  type: "filler" | "pause" | "look-away" | "unsupported" | "strong" | "posture";
  label: string;
  color: string;
}

export const REPLAY_MARKERS: ReplayMarker[] = [
  { timestamp: "00:17", seconds: 17, type: "filler", label: '"umm"', color: "var(--destructive)" },
  { timestamp: "00:31", seconds: 31, type: "look-away", label: "look-away", color: "var(--chart-3)" },
  { timestamp: "00:42", seconds: 42, type: "unsupported", label: "unsupported claim", color: "var(--chart-3)" },
  { timestamp: "01:05", seconds: 65, type: "strong", label: "strong answer segment", color: "var(--success)" },
  { timestamp: "01:22", seconds: 82, type: "filler", label: '"like"', color: "var(--destructive)" },
  { timestamp: "01:48", seconds: 108, type: "pause", label: "long pause (3.2s)", color: "var(--warning)" },
  { timestamp: "02:15", seconds: 135, type: "posture", label: "posture shift", color: "var(--warning)" },
  { timestamp: "02:38", seconds: 158, type: "strong", label: "quantified result", color: "var(--success)" },
  { timestamp: "03:01", seconds: 181, type: "filler", label: '"basically"', color: "var(--destructive)" },
  { timestamp: "03:24", seconds: 204, type: "look-away", label: "look-away", color: "var(--chart-3)" },
];

/* ── Practice drills ─────────────────────────────────────────────────────── */

export interface PracticeDrillData {
  id: string;
  title: string;
  duration: string;
  durationSeconds: number;
  objective: string;
  targetMetric: string;
  icon: string;
  completed: boolean;
  score?: number;
}

export const PRACTICE_DRILLS: PracticeDrillData[] = [
  { id: "filler", title: "Filler Reduction", duration: "60s", durationSeconds: 60, objective: "Speak for 60 seconds without fillers", targetMetric: "0 fillers", icon: "🎯", completed: false },
  { id: "star", title: "STAR Answer", duration: "60s", durationSeconds: 60, objective: "Complete a STAR answer with measurable result", targetMetric: "Score 80+", icon: "⭐", completed: true, score: 82 },
  { id: "vocab", title: "Vocabulary", duration: "5 min", durationSeconds: 300, objective: "Use 3 upgraded words naturally", targetMetric: "3 upgrades", icon: "📚", completed: false },
  { id: "camera", title: "Camera Engagement", duration: "45s", durationSeconds: 45, objective: "Maintain camera engagement above 80%", targetMetric: "80%+ engagement", icon: "📷", completed: false },
  { id: "claim", title: "Claim Defense", duration: "60s", durationSeconds: 60, objective: "Back every claim with evidence", targetMetric: "0 unsupported claims", icon: "🛡️", completed: false },
  { id: "energy", title: "Voice Energy", duration: "45s", durationSeconds: 45, objective: "Maintain consistent voice energy throughout", targetMetric: "Stable energy", icon: "🔊", completed: false },
];

/* ── Scheduler ───────────────────────────────────────────────────────────── */

export interface SchedulerDayData {
  date: string;
  dayLabel: string;
  duration: string;
  focus: string;
  completed: boolean;
  isRest: boolean;
}

export const SCHEDULER_DAYS: SchedulerDayData[] = [
  { date: "AUG 18", dayLabel: "Mon", duration: "15 min", focus: "Filler elimination", completed: false, isRest: false },
  { date: "AUG 19", dayLabel: "Tue", duration: "20 min", focus: "STAR practice", completed: false, isRest: false },
  { date: "AUG 20", dayLabel: "Wed", duration: "15 min", focus: "Vocabulary", completed: false, isRest: false },
  { date: "AUG 21", dayLabel: "Thu", duration: "20 min", focus: "Technical mock", completed: false, isRest: false },
  { date: "AUG 22", dayLabel: "Fri", duration: "—", focus: "Rest / Review", completed: false, isRest: true },
  { date: "AUG 23", dayLabel: "Sat", duration: "20 min", focus: "Camera + posture", completed: false, isRest: false },
  { date: "AUG 24", dayLabel: "Sun", duration: "15 min", focus: "Full mock interview", completed: false, isRest: false },
];

/* ── Session comparison (cross-session progress) ─────────────────────────── */

export interface SessionMetrics {
  session: string;
  date: string;
  fillers: number;
  cameraEngagement: number;
  deliveryStability: number;
  starScore: number;
  overallScore: number;
}

export const SESSION_HISTORY: SessionMetrics[] = [
  { session: "Session 1", date: "Aug 5", fillers: 16, cameraEngagement: 52, deliveryStability: 49, starScore: 51, overallScore: 58 },
  { session: "Session 2", date: "Aug 8", fillers: 13, cameraEngagement: 61, deliveryStability: 58, starScore: 62, overallScore: 64 },
  { session: "Session 3", date: "Aug 12", fillers: 10, cameraEngagement: 70, deliveryStability: 67, starScore: 71, overallScore: 71 },
  { session: "Session 4", date: "Aug 16", fillers: 7, cameraEngagement: 78, deliveryStability: 76, starScore: 80, overallScore: 76 },
];

/* ── Transcript data for replay ──────────────────────────────────────────── */

export interface TranscriptLine {
  timestamp: string;
  seconds: number;
  speaker: "interviewer" | "candidate";
  text: string;
}

export const TRANSCRIPT_DATA: TranscriptLine[] = [
  { timestamp: "00:00", seconds: 0, speaker: "interviewer", text: "Tell me about a project where you used data to solve a real problem." },
  { timestamp: "00:05", seconds: 5, speaker: "candidate", text: "Sure, so at my previous internship at a fintech company..." },
  { timestamp: "00:17", seconds: 17, speaker: "candidate", text: "...umm, we had this issue with customer churn prediction..." },
  { timestamp: "00:28", seconds: 28, speaker: "candidate", text: "I was responsible for building a dashboard that tracked key metrics..." },
  { timestamp: "00:42", seconds: 42, speaker: "candidate", text: "...and we improved accuracy by about 30 percent which was really good." },
  { timestamp: "01:05", seconds: 65, speaker: "candidate", text: "The baseline was a simple logistic regression with 65% accuracy, and after implementing gradient boosting with feature engineering, we reached 95% on the validation set." },
  { timestamp: "01:22", seconds: 82, speaker: "candidate", text: "We also, like, implemented A/B testing to validate the model in production..." },
  { timestamp: "01:48", seconds: 108, speaker: "candidate", text: "..." },
  { timestamp: "01:52", seconds: 112, speaker: "candidate", text: "The result was a 22% reduction in false positives, saving the company approximately $140K annually in misallocated retention spend." },
  { timestamp: "02:15", seconds: 135, speaker: "interviewer", text: "You mentioned improving accuracy by 30%. What was your baseline and how did you measure that improvement?" },
  { timestamp: "02:22", seconds: 142, speaker: "candidate", text: "Great question. The baseline model was a logistic regression trained on historical data..." },
  { timestamp: "02:38", seconds: 158, speaker: "candidate", text: "We measured using precision-recall curves and the F1 score went from 0.68 to 0.89." },
  { timestamp: "03:01", seconds: 181, speaker: "candidate", text: "The team basically adopted this as the standard approach..." },
  { timestamp: "03:24", seconds: 204, speaker: "candidate", text: "And it's still running in production today." },
];

/* ── Navigation items ────────────────────────────────────────────────────── */

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", path: "/", icon: "LayoutDashboard" },
  { id: "practice", label: "Practice", path: "/practice", icon: "Dumbbell" },
  { id: "mock", label: "Mock Interview", path: "/setup", icon: "Video" },
  { id: "progress", label: "Progress", path: "/progress", icon: "TrendingUp" },
  { id: "vocabulary", label: "Vocabulary", path: "/vocabulary", icon: "BookOpen" },
  { id: "dna", label: "Interview DNA", path: "/interview-dna", icon: "Dna" },
  { id: "reports", label: "Reports", path: "/report", icon: "FileBarChart" },
  { id: "planner", label: "Practice Planner", path: "/planner", icon: "CalendarDays" },
];
