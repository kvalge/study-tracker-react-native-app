import type { StudySession } from "@/types";
import { generateId } from "@/utils/id";
import { storageUtils } from "@/utils/storage";

/** Data the user enters for a new session; id and dates are filled in automatically. */
export type NewSessionInput = Pick<StudySession, "subjectId" | "duration" | "note">;

/**
 * Loads all sessions. Always returns a new array (never the stored one),
 * and falls back to an empty list when data is missing or loading fails.
 */
export async function loadSessions(): Promise<StudySession[]> {
  try {
    const sessions = await storageUtils.loadSessions();
    return Array.isArray(sessions) ? [...sessions] : [];
  } catch {
    return [];
  }
}

/** Creates a session dated now, saves it, and returns it. */
export async function addSession(input: NewSessionInput): Promise<StudySession> {
  const now = new Date().toISOString();
  const session: StudySession = {
    id: generateId(),
    subjectId: input.subjectId,
    duration: input.duration,
    note: input.note.trim(),
    date: now,
    createdAt: now,
  };

  const sessions = await loadSessions();
  await storageUtils.saveSessions([...sessions, session]);
  return session;
}

/** Deletes one session by id. */
export async function deleteSession(sessionId: string): Promise<void> {
  const sessions = await loadSessions();
  await storageUtils.saveSessions(sessions.filter((session) => session.id !== sessionId));
}

/** Deletes every session that belongs to the given subject. */
export async function deleteSessionsForSubject(subjectId: string): Promise<void> {
  const sessions = await loadSessions();
  await storageUtils.saveSessions(sessions.filter((session) => session.subjectId !== subjectId));
}
