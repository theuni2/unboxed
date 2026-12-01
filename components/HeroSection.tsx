import { Fragment } from "react";
import { HERO_RIBBON_ITEMS } from "@/data/unboxed";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container-shell hero-grid">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            YOUTH-LED PODCAST STORIES
          </p>
          <h1 id="hero-title" className="hero-title">
            Question the box. <span className="title-accent">Step beyond it.</span>
          </h1>
          <p className="hero-subcopy">
            UNBOXED explores the gender stereotypes that shape the choices, confidence and opportunities of young people.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#podcast">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8.5 7L13.5 10L8.5 13V7Z" fill="currentColor" />
              </svg>
              Listen to the podcast
            </a>
            <a className="btn btn-secondary" href="#about">
              Meet UNBOXED
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="collage-stage">
            <div className="dashed-frame" />
            <div className="organic-blob blob-terracotta" />
            <div className="organic-blob blob-marigold" />
            <div className="collage-card card-quote">
              <span className="card-kicker">OUR CORE QUESTION</span>
              <p>
                &ldquo;What could young people choose if nobody told them what they were &lsquo;supposed&rsquo; to be?&rdquo;
              </p>
            </div>
            <div className="collage-card card-mic">
              <div className="wave-bars">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div>
                <strong>Podcast &amp; Stories</strong>
                <span>People + Teen Voices</span>
              </div>
            </div>
            <div className="collage-pill pill-one">Girls &amp; Boys</div>
            <div className="collage-pill pill-two">Zero Labels</div>
          </div>
        </div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {HERO_RIBBON_ITEMS.map((item, idx) => (
            <Fragment key={item}>
              {idx > 0 && <span>•</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
