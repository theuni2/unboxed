export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="section section-vision"
      tabIndex={-1}
      aria-labelledby="vision-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">02 VISION &amp; MISSION</p>
          <h2 id="vision-heading" className="section-title">
            Why we exist
          </h2>
        </div>

        <div className="vision-mission-grid">
          <article className="vm-panel vm-mission">
            <div className="vm-kicker">
              <span className="vm-icon" aria-hidden="true">
                01
              </span>
              <h3>Our Mission</h3>
            </div>
            <p>
              UNBOXED is a youth-led platform that explores the gender stereotypes and expectations that can shape the choices, confidence and opportunities of young people. Through our podcast, we invite people from different fields to share their experiences, challenges and journeys of going beyond expectations placed on them.
            </p>
            <p>
              Alongside these conversations, we share people&apos;s stories, youth perspectives and educational resources to help young people recognise stereotypes, question them and feel confident in choosing their own paths.
            </p>
          </article>

          <article className="vm-panel vm-vision">
            <div className="vm-kicker">
              <span className="vm-icon" aria-hidden="true">
                02
              </span>
              <h3>Our Vision</h3>
            </div>
            <p className="vision-highlight">
              A generation of young people who are not limited by stereotypes about what girls or boys are &apos;supposed&apos; to do, look like, feel or become.
            </p>
            <p>
              We want UNBOXED to be a space where people&apos;s experiences are heard, different perspectives are welcomed, and young people are encouraged to think independently and challenge assumptions, to question the box, step beyond it and define themselves on their own terms.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
