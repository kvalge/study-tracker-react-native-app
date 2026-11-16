import { useState } from "react";

import { SUBJECT_COLORS } from "@/constants/Colors";
import { Limits } from "@/constants/Limits";
import type { NewSubjectInput } from "@/services/subjectService";
import { showError } from "@/utils/alerts";
import { validateSubjectForm } from "@/utils/validation";

import { ColorPicker } from "./ColorPicker";
import { FormInput } from "./FormInput";
import { FormModal } from "./FormModal";

interface AddSubjectModalProps {
  visible: boolean;
  onClose: () => void;
  /** Saves the subject; the modal resets and closes only if this succeeds. */
  onSubmit: (input: NewSubjectInput) => Promise<void>;
}

const DEFAULT_COLOR = SUBJECT_COLORS[0];

/** Form for a new subject: name, weekly goal in hours and a color, with validation alerts. */
export function AddSubjectModal({ visible, onClose, onSubmit }: AddSubjectModalProps) {
  const [name, setName] = useState("");
  const [weeklyGoalText, setWeeklyGoalText] = useState("");
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Clears all fields back to their defaults. */
  const resetForm = () => {
    setName("");
    setWeeklyGoalText("");
    setColor(DEFAULT_COLOR);
  };

  /** Discards the input and closes the modal. */
  const handleCancel = () => {
    resetForm();
    onClose();
  };

  /** Validates the input, shows an alert on error, otherwise saves and closes. */
  const handleSubmit = async () => {
    const result = validateSubjectForm(name, weeklyGoalText);
    if (!result.ok) {
      showError("Invalid subject", result.error);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ ...result.value, color });
      resetForm();
      onClose();
    } catch {
      showError("Could not save", "The subject could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      visible={visible}
      title="New subject"
      submitLabel="Add subject"
      isSubmitting={isSubmitting}
      onCancel={handleCancel}
      onSubmit={handleSubmit}
    >
      <FormInput
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g. Mathematics"
        maxLength={Limits.subjectNameMaxLength}
        autoCapitalize="sentences"
        returnKeyType="next"
      />
      <FormInput
        label="Weekly goal (hours)"
        value={weeklyGoalText}
        onChangeText={setWeeklyGoalText}
        placeholder="e.g. 5"
        keyboardType="numeric"
      />
      <ColorPicker
        label="Color"
        colors={SUBJECT_COLORS}
        selectedColor={color}
        onSelect={setColor}
      />
    </FormModal>
  );
}
