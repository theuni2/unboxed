import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — UNBOXED",
  description:
    "Stories and essays from UNBOXED celebrating people who broke stereotypes and defined themselves on their own terms.",
};

export default function BlogIndexPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="blog-page-main">
        <section className="section blog-index-section" aria-labelledby="blog-index-title">
          <div className="container-shell">
            <div className="blog-breadcrumb">
              <Link href="/" className="back-link">
                <span aria-hidden="true">←</span> Back to UNBOXED home
              </Link>
            </div>

            <div className="section-header">
              <p className="section-marker">THE UNBOXED BLOG</p>
              <h1 id="blog-index-title" className="hero-title">
                Stories that <span className="title-accent">question the box.</span>
              </h1>
              <p className="section-subcopy">
                Essays and spotlights on pioneers who refused to let expectations decide their future.
              </p>
            </div>

            <div className="blog-cards-grid">
              {BLOG_POSTS.map((post, idx) => (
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
                      priority={idx === 0}
                    />
                    <span className="blog-category-pill">{post.category}</span>
                  </div>

                  <div className="blog-card-body">
                    <div className="blog-meta-row">
                      <span>{post.publishedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="blog-card-title">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="blog-card-subtitle">{post.subtitle}</p>
                    <p className="blog-card-excerpt">{post.excerpt}</p>

                    <div className="blog-card-footer">
                      <Link href={`/blog/${post.slug}`} className="btn btn-primary">
                        Read full story <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
