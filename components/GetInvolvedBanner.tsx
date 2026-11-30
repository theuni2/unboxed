interface GetInvolvedBannerProps {
  onOpenInvolved: () => void;
}

export function GetInvolvedBanner({ onOpenInvolved }: GetInvolvedBannerProps) {
  return (
    <section
      id="get-involved"
      className="section section-involved"
      tabIndex={-1}
      aria-labelledby="involved-heading"
    >
      <div className="container-shell">
        <div className="involved-banner">
          <div className="involved-copy">
            <h2 id="involved-heading">Be part of UNBOXED</h2>
            <p>Volunteer, share your story anonymously, or suggest a woman for the podcast.</p>
          </div>
          <div className="involved-actions">
            <button type="button" className="btn btn-accent btn-lg" onClick={onOpenInvolved}>
              Get involved <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
