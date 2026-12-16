import { WORKBOOK_READY, WORKBOOK_RESOURCES } from "@/data/unboxed";

export function WorkbookSection() {
  return (
    <section
      id="workbook"
      className="section section-workbook"
      tabIndex={-1}
      aria-labelledby="workbook-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-marker">04 WORKSHEETS &amp; WORKBOOK</p>
          <h2 id="workbook-heading" className="section-title">
            Tools to recognise and question stereotypes
          </h2>
          <p className="section-subcopy">
            {WORKBOOK_READY
              ? "Free, printable resources for classrooms, clubs or personal reflection."
              : "We're working on free, printable resources for classrooms, clubs and personal reflection."}
          </p>
        </div>

        {WORKBOOK_READY ? (
          <div className="resources-grid">
            {WORKBOOK_RESOURCES.map((res) => (
              <article
                key={res.title}
                className={res.featured ? "resource-card resource-featured" : "resource-card"}
              >
                <span className="resource-type">{res.type}</span>
                <h3>{res.title}</h3>
                <p>{res.description}</p>
                <div className="resource-footer">
                  <span className="resource-meta">{res.meta}</span>
                  <a className="resource-download" href={res.href} download={res.downloadName}>
                    Download PDF <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="workbook-coming-soon">Coming soon</p>
        )}
      </div>
    </section>
  );
}
