import { PEOPLE_PROFILES, type PersonProfile, type TeenVoice } from "@/data/unboxed";

interface BreakingTheBoxSectionProps {
  teenVoices: TeenVoice[];
  onSelectStory: (profile: PersonProfile) => void;
  onOpenTeenModal: () => void;
}

export function BreakingTheBoxSection({
  teenVoices,
  onSelectStory,
  onOpenTeenModal,
}: BreakingTheBoxSectionProps) {
  return (
    <section
      id="breaking-the-box"
      className="section section-stories"
      tabIndex={-1}
      aria-labelledby="breaking-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">03 BREAKING THE BOX</p>
          <h2 id="breaking-heading" className="section-title">
            The people who stepped out
          </h2>
          <p className="section-subcopy">
            Stories of people from different fields who faced expectations, questioned them and built their own paths.
          </p>
        </div>

        <div className="stories-grid">
          {PEOPLE_PROFILES.map((profile) => (
            <article key={profile.id} className={`story-card story-${profile.accent}`}>
              <div className="story-media" aria-hidden="true">
                <span className="story-field-tag">{profile.field}</span>
                <span className="story-photo-note">Photo placeholder</span>
              </div>
              <div className="story-body">
                <h3 className="story-name">{profile.name}</h3>
                <p className="story-summary">{profile.summary}</p>
                <button
                  type="button"
                  className="story-action"
                  onClick={() => onSelectStory(profile)}
                >
                  Read their story <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="teen-voices-callout">
          <div className="teen-callout-header">
            <div className="teen-callout-copy">
              <span className="callout-badge">100% Anonymous</span>
              <h3>Teen voices, anonymous</h3>
              <p>
                Alongside people&apos;s stories, we share anonymous experiences and opinions from teenagers.
              </p>
            </div>
            <button type="button" className="btn btn-dark" onClick={onOpenTeenModal}>
              Share yours <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="teen-wall" aria-label="Recent anonymous teen voices">
            <div className="teen-wall-header">
              <span>Voices from teens</span>
              <span className="teen-wall-note">Sample placeholders + stories you submit here</span>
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
        </div>
      </div>
    </section>
  );
}
