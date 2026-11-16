import type { Subject } from "@/types";
import { generateId } from "@/utils/id";
import { storageUtils } from "@/utils/storage";

import { deleteSessionsForSubject } from "./sessionService";

/** Data the user enters for a new subject; id and createdAt are filled in automatically. */
export type NewSubjectInput = Pick<Subject, "name" | "weeklyGoal" | "color">;

/**
 * Loads all subjects. Always returns a new array (never the stored one),
 * and falls back to an empty list when data is missing or loading fails.
 */
export async function loadSubjects(): Promise<Subject[]> {
  try {
    const subjects = await storageUtils.loadSubjects();
    return Array.isArray(subjects) ? [...subjects] : [];
  } catch {
    return [];
  }
}

/** Creates a subject, saves it, and returns it. */
export async function addSubject(input: NewSubjectInput): Promise<Subject> {
  const subject: Subject = {
    id: generateId(),
    name: input.name.trim(),
    weeklyGoal: input.weeklyGoal,
    color: input.color,
    createdAt: new Date().toISOString(),
  };

  const subjects = await loadSubjects();
  await storageUtils.saveSubjects([...subjects, subject]);
  return subject;
}

/** Deletes a subject and all of its sessions. */
export async function deleteSubject(subjectId: string): Promise<void> {
  const subjects = await loadSubjects();
  await storageUtils.saveSubjects(subjects.filter((subject) => subject.id !== subjectId));
  await deleteSessionsForSubject(subjectId);
}
