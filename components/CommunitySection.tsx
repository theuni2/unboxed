import { COMMUNITY_PILLARS, type CommunityPillar } from "@/data/unboxed";

function PillarIcon({ id }: { id: CommunityPillar["id"] }) {
  if (id === "schools") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 19.5V6.5C4 5.4 4.9 4.5 6 4.5H19V19.5H6C4.9 19.5 4 18.6 4 17.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M8 9H15M8 13H13" stroke="var(--accent-primary)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "drives") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.5" cy="9.5" r="2.5" stroke="var(--accent-primary)" strokeWidth="1.8" />
        <path
          d="M3.5 19C4.2 15.6 6.4 14 9 14C11.6 14 13.8 15.6 14.5 19"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14.5 15C16.8 14.8 19.2 16 20 19"
          stroke="var(--accent-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 4L14.3 8.7L19.5 9.4L15.7 13L16.6 18.2L12 15.7L7.4 18.2L8.3 13L4.5 9.4L9.7 8.7L12 4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CommunitySection() {
  return (
    <section
      id="community"
      className="section section-community"
      tabIndex={-1}
      aria-labelledby="community-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">05 COMMUNITY SERVICE</p>
          <h2 id="community-heading" className="section-title">
            Taking it beyond the screen
          </h2>
          <p className="section-subcopy">
            UNBOXED is also about action: bringing these conversations to the communities around us.
          </p>
        </div>

        <div className="pillars-grid">
          {COMMUNITY_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-icon" aria-hidden="true">
                <PillarIcon id={pillar.id} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
