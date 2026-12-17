import { TEEN_VOICES_READY, type TeenVoice } from "@/data/unboxed";

interface BreakingTheBoxSectionProps {
  teenVoices: TeenVoice[];
  onOpenTeenModal: () => void;
}

export function BreakingTheBoxSection({
  teenVoices,
  onOpenTeenModal,
}: BreakingTheBoxSectionProps) {
  return (
    <section
      id="teen-voices"
      className="section section-stories"
      tabIndex={-1}
      aria-labelledby="breaking-heading"
    >
      <div className="container-shell">
        <div className="teen-voices-callout">
          <div className="teen-callout-header">
            <div className="teen-callout-copy">
              <span className="callout-badge">100% Anonymous</span>
              <h2 id="breaking-heading">Teen voices, anonymous</h2>
              <p>
                Alongside people&apos;s stories, we share anonymous experiences and opinions from teenagers.
              </p>
            </div>
            {TEEN_VOICES_READY ? (
              <button type="button" className="btn btn-dark" onClick={onOpenTeenModal}>
                Share yours <span aria-hidden="true">→</span>
              </button>
            ) : (
              <p className="teen-coming-soon">Coming soon</p>
            )}
          </div>

          {teenVoices.length > 0 && (
            <div className="teen-wall" aria-label="Stories you have shared">
              <div className="teen-wall-header">
                <span>Your stories</span>
                <span className="teen-wall-note">Only visible to you, on this device</span>
              </div>
              <ul className="teen-notes-grid">
                {teenVoices.map((item) => (
                  <li key={item.id} className={item.isUser ? "teen-note is-new" : "teen-note"}>
                    <span className="teen-note-topic">{item.topic}</span>
                    <p>{item.text}</p>
                    <span className="teen-note-meta">{item.meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
