import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import * as sessionService from "@/services/sessionService";
import type { NewSessionInput } from "@/services/sessionService";
import * as subjectService from "@/services/subjectService";
import type { NewSubjectInput } from "@/services/subjectService";
import type { StudySession, Subject } from "@/types";

/** Loads subjects and sessions together from storage. */
async function loadAll(): Promise<[Subject[], StudySession[]]> {
  return Promise.all([subjectService.loadSubjects(), sessionService.loadSessions()]);
}

/**
 * Shared data hook for both tabs.
 * Reloads subjects AND sessions every time the screen gains focus (tabs stay mounted,
 * so a plain useEffect would only run once), and exposes add/delete actions that
 * save to storage and then refresh the state.
 */
export function useStudyData() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);

  /** Reads the latest data from storage into state. */
  const reload = useCallback(async () => {
    const [loadedSubjects, loadedSessions] = await loadAll();
    setSubjects(loadedSubjects);
    setSessions(loadedSessions);
  }, []);

  // Reload on every focus; ignore the result if the screen lost focus before loading finished.
  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      loadAll().then(([loadedSubjects, loadedSessions]) => {
        if (isActive) {
          setSubjects(loadedSubjects);
          setSessions(loadedSessions);
        }
      });
      return () => {
        isActive = false;
      };
    }, []),
  );

  /** Saves a new subject and refreshes the data. */
  const addSubject = useCallback(
    async (input: NewSubjectInput) => {
      await subjectService.addSubject(input);
      await reload();
    },
    [reload],
  );

  /** Deletes a subject together with its sessions and refreshes the data. */
  const deleteSubject = useCallback(
    async (subjectId: string) => {
      await subjectService.deleteSubject(subjectId);
      await reload();
    },
    [reload],
  );

  /** Saves a new session and refreshes the data. */
  const addSession = useCallback(
    async (input: NewSessionInput) => {
      await sessionService.addSession(input);
      await reload();
    },
    [reload],
  );

  /** Deletes one session and refreshes the data. */
  const deleteSession = useCallback(
    async (sessionId: string) => {
      await sessionService.deleteSession(sessionId);
      await reload();
    },
    [reload],
  );

  return { subjects, sessions, addSubject, deleteSubject, addSession, deleteSession };
}
