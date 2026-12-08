import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article not found — UNBOXED" };
  }

  return {
    title: `${post.title} — UNBOXED Blog`,
    description: post.subtitle,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main id="main-content" className="blog-page-main">
        <article className="section blog-article-section" aria-labelledby="article-title">
          <div className="container-shell blog-article-container">
            <div className="blog-breadcrumb">
              <Link href="/blog" className="back-link">
                <span aria-hidden="true">←</span> Back to all articles
              </Link>
            </div>

            <header className="article-header">
              <div className="article-badges">
                <span className="story-field-tag">{post.category}</span>
                <span className="article-read-meta">
                  {post.publishedLabel} · {post.readTime}
                </span>
              </div>

              <h1 id="article-title" className="article-title">
                {post.title}
              </h1>
              <p className="article-subtitle">{post.subtitle}</p>
            </header>

            <div className="article-hero-grid">
              <figure className="article-portrait-figure">
                <div className="article-portrait-frame">
                  <div className="article-portrait-wrap">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={720}
                      height={540}
                      className={
                        post.coverZoom
                          ? "article-portrait-img is-archival-crop"
                          : "article-portrait-img"
                      }
                      priority
                    />
                  </div>
                </div>
                <figcaption className="article-caption">{post.coverCaption}</figcaption>
              </figure>

              <aside className="article-facts-card" aria-label="Quick facts">
                <span className="placeholder-tag">At a Glance</span>
                <dl className="article-facts-list">
                  {post.facts.map((fact) => (
                    <div key={fact.label} className="article-fact-row">
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>

            <div className="article-body">
              {post.paragraphs.slice(0, 2).map((paragraph, index) => (
                <p key={index} className={index === 0 ? "article-lead" : undefined}>
                  {paragraph}
                </p>
              ))}

              <blockquote className="article-pullquote">
                <p>{post.pullQuote}</p>
              </blockquote>

              {post.paragraphs.slice(2).map((paragraph, index) => (
                <p key={index + 2}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
