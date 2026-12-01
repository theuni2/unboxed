export function IntroSection() {
  return (
    <section id="about" className="section section-intro" tabIndex={-1} aria-labelledby="about-heading">
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">01 INTRODUCTION</p>
          <h2 id="about-heading" className="section-title">
            Hi, we&apos;re UNBOXED.
          </h2>
        </div>

        <div className="intro-layout">
          <div className="intro-copy">
            <p className="lead-text">
              UNBOXED is a youth-led platform exploring the expectations placed on girls and boys, and how they quietly shape what young people choose to do, be and become.
            </p>
            <p>
              Founded by Grisha, it started as a passion project: a space to listen to people who went beyond expectations and to hear honest, anonymous voices from teenagers.
            </p>

            <aside className="placeholder-note" aria-label="Founder bio placeholder">
              <span className="placeholder-tag">Editable Founder Note</span>
              <p>[Add a short line about Grisha: age, school or city, and why she started UNBOXED.]</p>
            </aside>
          </div>

          <figure className="founder-portrait">
            <div className="portrait-frame">
              {/* Swap this placeholder for next/image once Grisha's photo is added to public/images/grisha.jpg */}
              <div className="portrait-placeholder" role="img" aria-label="Placeholder for photo of Grisha">
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                  <circle cx="28" cy="21" r="9" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M12 45C13.5 36.5 20 32.5 28 32.5C36 32.5 42.5 36.5 44 45"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M40 12L46 6M46 6H41M46 6V11"
                    stroke="#D95D39"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="portrait-label">Photo of Grisha (replace with image)</span>
                <span className="portrait-hint">
                  Recommended: 4:5 vertical portrait in <code>public/images/grisha.jpg</code>
                </span>
              </div>
              <div className="portrait-badge">Founder · UNBOXED</div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
