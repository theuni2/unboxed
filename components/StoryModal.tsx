"use client";

import { useEffect, useId, useRef } from "react";
import type { PersonProfile } from "@/data/unboxed";
import { useDialogBehavior } from "@/lib/useDialogBehavior";

interface StoryModalProps {
  profile: PersonProfile | null;
  onClose: () => void;
  onJumpToEpisode: (episodeNumber: string) => void;
}

export function StoryModal({
  profile,
  onClose,
  onJumpToEpisode,
}: StoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useDialogBehavior(dialogRef);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (profile && !dialog.open) {
      dialog.showModal();
    } else if (!profile && dialog.open) {
      dialog.close();
    }
  }, [profile]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="story-modal"
      className="unboxed-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="dialog-surface">
        <div className="dialog-header">
          <span className="story-field-tag">{profile?.field ?? "Field"}</span>
          <form method="dialog">
            <button
              type="submit"
              className="dialog-close"
              aria-label="Close story dialog"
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
          {profile?.name ?? "Name Surname"}
        </h1>
        <blockquote className="dialog-quote">{profile?.quote}</blockquote>

        <div className="dialog-story-blocks">
          <div className="story-block">
            <h2>The box they were handed</h2>
            <p>{profile?.boxHanded}</p>
          </div>
          <div className="story-block">
            <h2>How they stepped beyond it</h2>
            <p>{profile?.steppedBeyond}</p>
          </div>
        </div>

        <div className="dialog-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              if (!profile) return;
              dialogRef.current?.close();
              onJumpToEpisode(profile.relatedEpisode);
            }}
          >
            Listen to Episode {profile?.relatedEpisode ?? "03"}
          </button>
          <form method="dialog">
            <button type="submit" className="btn btn-primary">
              Done reading
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
