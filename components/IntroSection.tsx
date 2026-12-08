import Image from "next/image";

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

            <aside className="placeholder-note" aria-label="Founder's note">
              <span className="placeholder-tag">Founder&apos;s Note</span>
              <p>
                Hi, my appellation is Grisha Bhatia, a 13-year-old student at PSG Clifton International School, Gurgaon, and the founder of UNBOXED. I started it to challenge stereotypes, question social norms and inspire change, one conversation at a time. I believe age should never limit our ability to make a difference and create a more equal world.
              </p>
            </aside>
          </div>

          <figure className="founder-portrait">
            <div className="portrait-frame">
              <div className="portrait-photo-wrap">
                <Image
                  src="/images/grisha.jpg"
                  alt="Grisha Bhatia, founder of UNBOXED"
                  width={686}
                  height={744}
                  className="portrait-photo"
                />
              </div>
              <div className="portrait-badge">Founder · UNBOXED</div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
