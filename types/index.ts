/** A subject the user studies, with a weekly goal and a display color. */
export interface Subject {
  id: string;
  name: string;
  weeklyGoal: number; // hours
  color: string; // hex, e.g. "#4F46E5"
  createdAt: string; // ISO date string
}

/** One study session, linked to a subject. */
export interface StudySession {
  id: string;
  subjectId: string; // references Subject.id
  duration: number; // minutes
  date: string; // ISO date string
  note: string; // may be empty
  createdAt: string; // ISO date string
}
