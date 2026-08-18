export type InterviewStepId =
  | "setup"
  | "job-description"
  | "device-check"
  | "interview"
  | "processing"
  | "report";

export const INTERVIEW_STEPS: { id: InterviewStepId; label: string; path: string }[] = [
  { id: "setup", label: "Setup", path: "/setup" },
  { id: "job-description", label: "Job analysis", path: "/job-description" },
  { id: "device-check", label: "Device check", path: "/device-check" },
  { id: "interview", label: "Interview", path: "/interview" },
  { id: "processing", label: "Processing", path: "/processing" },
  { id: "report", label: "Report", path: "/report" },
];

export const ROLE_OPTIONS = [
  "Software Engineer (New Grad)",
  "Frontend Engineer",
  "Data Analyst",
  "Product Manager (APM)",
  "Machine Learning Intern",
];

export const ROUND_TYPES = [
  {
    id: "behavioural",
    title: "Behavioural",
    blurb: "Story structure, ownership signals, STAR discipline.",
  },
  { id: "technical", title: "Technical", blurb: "Concept clarity and explaining your reasoning." },
  { id: "hr", title: "HR / Screening", blurb: "Motivation, salary framing, culture fit." },
  { id: "case", title: "Case discussion", blurb: "Structured thinking under mild pressure." },
];

export const DIFFICULTIES = ["Warm-up", "Realistic", "Pressure"] as const;

export const EXTRACTED_SKILLS = [
  "React",
  "TypeScript",
  "REST APIs",
  "System design basics",
  "SQL",
  "Git workflows",
  "Stakeholder communication",
  "Unit testing",
];

export const JD_FOCUS_AREAS = [
  {
    title: "Frontend depth",
    weight: 34,
    note: "Component architecture and state handling appear 6 times.",
  },
  { title: "Collaboration", weight: 26, note: "Cross-team delivery is called out in two bullets." },
  { title: "Data fluency", weight: 22, note: "SQL and metrics literacy listed as a plus." },
  { title: "Ownership", weight: 18, note: "End-to-end feature ownership expected." },
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    type: "Warm-up",
    text: "Walk me through your background and what pulled you toward this role.",
    prep: 30,
    answer: 120,
  },
  {
    id: 2,
    type: "Behavioural",
    text: "Tell me about a time you disagreed with a teammate on a technical decision.",
    prep: 30,
    answer: 180,
  },
  {
    id: 3,
    type: "Technical",
    text: "How would you explain client-side state management to a non-technical stakeholder?",
    prep: 45,
    answer: 180,
  },
  {
    id: 4,
    type: "Behavioural",
    text: "Describe a project that slipped. What did you change the next time?",
    prep: 30,
    answer: 180,
  },
  {
    id: 5,
    type: "Closing",
    text: "What questions do you have for the team?",
    prep: 20,
    answer: 120,
  },
];

export const PROCESSING_STAGES = [
  "Uploading session recording",
  "Transcribing your responses",
  "Measuring pace, pauses and filler words",
  "Analysing eye contact and posture",
  "Scoring answer structure against the job description",
  "Composing your coaching report",
];

export const SCORE_BREAKDOWN = [
  { label: "Content & structure", score: 78, hint: "STAR complete in 3 of 5 answers" },
  { label: "Clarity of speech", score: 84, hint: "Steady articulation, few restarts" },
  { label: "Confidence & delivery", score: 71, hint: "Volume dips at answer endings" },
  { label: "Body language", score: 66, hint: "Eye contact drops during technical answers" },
  { label: "Relevance to role", score: 81, hint: "Strong mapping to frontend depth" },
];

export const DELIVERY_TIMELINE = [
  { q: "Q1", pace: 132, filler: 6, confidence: 62 },
  { q: "Q2", pace: 148, filler: 11, confidence: 70 },
  { q: "Q3", pace: 165, filler: 14, confidence: 66 },
  { q: "Q4", pace: 140, filler: 7, confidence: 78 },
  { q: "Q5", pace: 128, filler: 4, confidence: 84 },
];

export const RADAR_DATA = SCORE_BREAKDOWN.map((s) => ({
  axis: s.label.split(" ")[0],
  value: s.score,
}));

export const STRENGTHS = [
  "Concrete metrics in two of five answers — keep doing this.",
  "Recovered well after a stumble instead of restarting the answer.",
  "Vocabulary matched the job description's frontend language.",
];

export const IMPROVEMENTS = [
  "Filler words spike in the first 15 seconds — take a breath before answering.",
  "Two answers ended without a result. Close with the outcome.",
  "Eye contact drops when recalling technical detail; look up before continuing.",
];

export const QUESTION_REVIEW = [
  {
    id: 1,
    question: "Walk me through your background...",
    score: 82,
    verdict: "Strong" as const,
    note: "Clear arc, but the ending trailed off.",
  },
  {
    id: 2,
    question: "Tell me about a time you disagreed...",
    score: 74,
    verdict: "Solid" as const,
    note: "Situation was long; result was rushed.",
  },
  {
    id: 3,
    question: "Explain client-side state management...",
    score: 63,
    verdict: "Needs work" as const,
    note: "Jargon-heavy for a non-technical listener.",
  },
  {
    id: 4,
    question: "Describe a project that slipped...",
    score: 79,
    verdict: "Solid" as const,
    note: "Good reflection, weak quantification.",
  },
  {
    id: 5,
    question: "What questions do you have...",
    score: 86,
    verdict: "Strong" as const,
    note: "Specific, researched questions.",
  },
];
