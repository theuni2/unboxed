import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";

export function BlogSection() {
  if (!BLOG_POSTS.length) return null;

  return (
    <section
      id="blog"
      className="section section-blog"
      tabIndex={-1}
      aria-labelledby="blog-heading"
    >
      <div className="container-shell">
        <div className="section-header-row">
          <div className="section-header">
            <p className="section-marker">THE UNBOXED BLOG</p>
            <h2 id="blog-heading" className="section-title">
              Stories &amp; essays beyond the box
            </h2>
            <p className="section-subcopy">
              Deep-dives into people who challenged expectations in history, science, art, and everyday life.
            </p>
          </div>
          <Link href="/blog" className="btn btn-secondary">
            View all articles <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="blog-cards-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="blog-card">
              <div className="blog-card-media">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={640}
                  height={420}
                  className={
                    post.coverZoom ? "blog-card-img is-archival-crop" : "blog-card-img"
                  }
                />
                <span className="blog-category-pill">{post.category}</span>
              </div>

              <div className="blog-card-body">
                <div className="blog-meta-row">
                  <span>{post.publishedLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="blog-card-title">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="blog-card-subtitle">{post.subtitle}</p>
                <p className="blog-card-excerpt">{post.excerpt}</p>

                <div className="blog-card-footer">
                  <Link href={`/blog/${post.slug}`} className="story-action">
                    Read full story <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
