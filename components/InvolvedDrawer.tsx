"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useAccessibleForm } from "@/lib/useAccessibleForm";
import { useDialogBehavior } from "@/lib/useDialogBehavior";

interface InvolvedDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ROLES = [
  "Volunteer with UNBOXED",
  "Suggest a woman for the podcast",
  "Host a school or community session",
  "Partner or share resources",
];

export function InvolvedDrawer({ open, onClose }: InvolvedDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const titleId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const messageId = useId();
  const messageHintId = useId();
  const messageErrorId = useId();

  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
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
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const role = String(data.get("role") || ROLES[0]);
    const message = String(data.get("message") || "").trim();

    setSubmitting(true);
    try {
      await fetch("/api/get-involved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, message }),
      });

      setSubmittedSummary(
        `Thanks, ${name}! Your note about "${role}" has been received. (Connect /api/get-involved to your email provider or database to store inquiries.)`
      );
      requestAnimationFrame(() => successRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="involved-drawer"
      className="drawer-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="drawer-sheet">
        <div className="dialog-header">
          <span className="section-marker">JOIN UNBOXED</span>
          <form method="dialog">
            <button
              type="submit"
              className="dialog-close"
              aria-label="Close Get Involved drawer"
              autoFocus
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
          Be part of UNBOXED
        </h1>
        <p className="dialog-intro">
          Volunteer with our team, suggest an inspiring woman for the podcast, or bring UNBOXED workshops to your school.
        </p>

        <form
          ref={formRef}
          className="unboxed-form"
          hidden={Boolean(submittedSummary)}
          onSubmit={handleSubmit}
          noValidate
        >
          <fieldset className="radio-stack-fieldset">
            <legend>How would you like to get involved?</legend>
            <div className="radio-stack">
              {ROLES.map((role, index) => {
                const radioId = `${titleId}-role-${index}`;
                return (
                  <div key={role} className="radio-option">
                    <input
                      type="radio"
                      id={radioId}
                      name="role"
                      value={role}
                      defaultChecked={index === 0}
                    />
                    <label htmlFor={radioId}>{role}</label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor={nameId}>
              Your name <span className="req-mark" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id={nameId}
              name="name"
              autoComplete="name"
              required
              data-error={nameErrorId}
            />
            <div id={nameErrorId} className="error-msg">
              <span role="img" aria-label="Error">
                !
              </span>{" "}
              Please enter your name so we know who to reply to.
            </div>
          </div>

          <div className="field">
            <label htmlFor={emailId}>
              Email address <span className="req-mark" aria-hidden="true">*</span>
            </label>
            <span id={emailHintId} className="field-hint">
              Format: you@example.com
            </span>
            <input
              type="email"
              id={emailId}
              name="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              aria-describedby={emailHintId}
              data-error={emailErrorId}
            />
            <div id={emailErrorId} className="error-msg">
              <span role="img" aria-label="Error">
                !
              </span>{" "}
              Enter an email address in the format you@example.com.
            </div>
          </div>

          <div className="field">
            <label htmlFor={messageId}>
              Tell us a bit more <span className="req-mark" aria-hidden="true">*</span>
            </label>
            <span id={messageHintId} className="field-hint">
              Share your idea, guest nomination, or school details.
            </span>
            <textarea
              id={messageId}
              name="message"
              rows={4}
              required
              minLength={10}
              aria-describedby={messageHintId}
              data-error={messageErrorId}
            />
            <div id={messageErrorId} className="error-msg">
              <span role="img" aria-label="Error">
                !
              </span>{" "}
              Please add a short note (at least 10 characters).
            </div>
          </div>

          <div className="drawer-submit-wrap">
            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? "Sending..." : "Send message"}
            </button>
            <p className="form-footnote">
              Connected to <code>/api/get-involved</code> route handler.
            </p>
          </div>
        </form>

        {submittedSummary && (
          <div ref={successRef} className="success-panel" tabIndex={-1}>
            <span className="callout-badge">Received</span>
            <h2>Thank you for stepping up!</h2>
            <p>{submittedSummary}</p>
            <div className="dialog-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  formRef.current?.reset();
                  setSubmittedSummary(null);
                  requestAnimationFrame(() => document.getElementById(nameId)?.focus());
                }}
              >
                Send another note
              </button>
              <form method="dialog">
                <button type="submit" className="btn btn-primary">
                  Close
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
