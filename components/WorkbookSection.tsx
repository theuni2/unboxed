import { WORKBOOK_RESOURCES } from "@/data/unboxed";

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
          <p className="section-marker">05 WORKSHEETS &amp; WORKBOOK</p>
          <h2 id="workbook-heading" className="section-title">
            Tools to recognise and question stereotypes
          </h2>
          <p className="section-subcopy">
            Free, printable resources for classrooms, clubs or personal reflection.
          </p>
        </div>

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
      </div>
    </section>
  );
}
