"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { TeenVoice } from "@/data/unboxed";
import { useAccessibleForm } from "@/lib/useAccessibleForm";
import { useDialogBehavior } from "@/lib/useDialogBehavior";

interface TeenVoiceModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitted: (voice: TeenVoice) => void;
}

const TOPICS = [
  "School & Subjects",
  "Sports & Appearance",
  "Feelings & Expectations",
  "Future & Career",
];

export function TeenVoiceModal({ open, onClose, onSubmitted }: TeenVoiceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const ageId = useId();
  const ageHintId = useId();
  const storyId = useId();
  const storyHintId = useId();
  const storyErrorId = useId();
  const [submitting, setSubmitting] = useState(false);

  useDialogBehavior(dialogRef);
  const { validateForm } = useAccessibleForm(formRef);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm() || !formRef.current) return;

    const data = new FormData(formRef.current);
    const topic = String(data.get("topic") || TOPICS[0]);
    const rawAge = String(data.get("age") || "").trim();
    const story = String(data.get("story") || "").trim();

    setSubmitting(true);
    try {
      const response = await fetch("/api/teen-voices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, age: rawAge, story }),
      });

      const payload = response.ok ? await response.json() : null;
      const newVoice: TeenVoice = payload?.voice ?? {
        id: `teen-${Date.now()}`,
        topic,
        meta: rawAge ? `Anonymous · ${rawAge}` : "Anonymous",
        text: `"${story}"`,
        isUser: true,
      };

      onSubmitted(newVoice);
      formRef.current.reset();
      dialogRef.current?.close("submitted");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="teen-voice-modal"
      className="unboxed-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="dialog-surface">
        <div className="dialog-header">
          <span className="callout-badge">100% Anonymous</span>
          <form method="dialog">
            <button
              type="submit"
              className="dialog-close"
              aria-label="Close anonymous story form"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>
        </div>

        <h1 id={titleId} className="dialog-title">
          Share your voice, anonymously
        </h1>
        <p className="dialog-intro">
          Tell us about an expectation or stereotype you&apos;ve noticed, questioned, or felt pressured by. No name or email needed.
        </p>

        <form ref={formRef} className="unboxed-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="radio-pills-fieldset">
            <legend>What is it mostly about?</legend>
            <div className="radio-pills">
              {TOPICS.map((topic, index) => {
                const radioId = `${titleId}-topic-${index}`;
                return (
                  <div key={topic} className="radio-pill">
                    <input
                      type="radio"
                      id={radioId}
                      name="topic"
                      value={topic}
                      defaultChecked={index === 0}
                    />
                    <label htmlFor={radioId}>{topic}</label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor={ageId}>Optional age or label</label>
            <span id={ageHintId} className="field-hint">
              Leave blank to stay simply &ldquo;Anonymous&rdquo;.
            </span>
            <input
              type="text"
              id={ageId}
              name="age"
              maxLength={24}
              placeholder="e.g., 16, or Student"
              aria-describedby={ageHintId}
            />
          </div>

          <div className="field">
            <label htmlFor={storyId}>
              Your experience or thought <span className="req-mark" aria-hidden="true">*</span>
            </label>
            <span id={storyHintId} className="field-hint">
              At least 20 characters. Avoid sharing full names of others.
            </span>
            <textarea
              id={storyId}
              name="story"
              rows={4}
              required
              minLength={20}
              maxLength={400}
              autoFocus
              aria-describedby={storyHintId}
              data-error={storyErrorId}
            />
            <div id={storyErrorId} className="error-msg">
              <span role="img" aria-label="Error">
                !
              </span>{" "}
              Please write at least 20 characters before sharing.
            </div>
          </div>

          <div className="dialog-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => dialogRef.current?.close("cancel")}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Posting..." : "Post anonymously"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
