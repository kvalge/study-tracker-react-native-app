import { useState } from "react";

import { Limits } from "@/constants/Limits";
import type { NewSessionInput } from "@/services/sessionService";
import type { Subject } from "@/types";
import { showError } from "@/utils/alerts";
import { validateSessionForm } from "@/utils/validation";

import { FormInput } from "./FormInput";
import { FormModal } from "./FormModal";
import { SubjectRadioGroup } from "./SubjectRadioGroup";

interface AddSessionModalProps {
  visible: boolean;
  subjects: Subject[];
  onClose: () => void;
  /** Saves the session; the modal resets and closes only if this succeeds. */
  onSubmit: (input: NewSessionInput) => Promise<void>;
}

/**
 * Form for a new study session: subject (radio group), duration in minutes and optional notes.
 * The date is set to "now" automatically when the session is saved.
 */
export function AddSessionModal({ visible, subjects, onClose, onSubmit }: AddSessionModalProps) {
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [durationText, setDurationText] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Clears all fields back to their defaults. */
  const resetForm = () => {
    setSubjectId(null);
    setDurationText("");
    setNote("");
  };

  /** Discards the input and closes the modal. */
  const handleCancel = () => {
    resetForm();
    onClose();
  };

  /** Validates the input, shows an alert on error, otherwise saves and closes. */
  const handleSubmit = async () => {
    const result = validateSessionForm(
      subjectId,
      durationText,
      subjects.map((subject) => subject.id),
    );
    if (!result.ok) {
      showError("Invalid session", result.error);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ ...result.value, note });
      resetForm();
      onClose();
    } catch {
      showError("Could not save", "The session could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      visible={visible}
      title="New study session"
      submitLabel="Add session"
      isSubmitting={isSubmitting}
      onCancel={handleCancel}
      onSubmit={handleSubmit}
    >
      <SubjectRadioGroup
        label="Subject"
        subjects={subjects}
        selectedId={subjectId}
        onSelect={setSubjectId}
      />
      <FormInput
        label="Duration (minutes)"
        value={durationText}
        onChangeText={setDurationText}
        placeholder="e.g. 45"
        keyboardType="numeric"
      />
      <FormInput
        label="Notes (optional)"
        value={note}
        onChangeText={setNote}
        placeholder="What did you study?"
        multiline
        maxLength={Limits.sessionNoteMaxLength}
      />
    </FormModal>
  );
}
