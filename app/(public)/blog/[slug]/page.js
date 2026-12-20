import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogPostBySlug as dbGetBlogPostBySlug, getBlogPosts } from "@/lib/db";
import { getBlogSeoMeta, addTableDataLabels } from "@/lib/blogSeo";
import BlogMessageForm from "@/components/BlogMessageForm";
import { Calendar, User, ArrowLeft, Tag, ShieldCheck, ChevronRight } from "lucide-react";
import { cache } from "react";

// Cache database queries across metadata generation and page rendering
const getBlogPostBySlug = cache(dbGetBlogPostBySlug);

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thesevenspice.com").replace(/\/+$/, "");

export async function generateMetadata({ params }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return {};

  const seo = getBlogSeoMeta(post);
  const canonicalPath = `/blog/${post.slug}`;
  const ogImage = post.featured_image || "/images/logo/seven-spices-og.png";

  return {
    title: seo.seoTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    authors: [{ name: post.author }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: seo.seoTitle,
      description: seo.metaDescription,
      url: canonicalPath,
      siteName: "TheSevenSpice",
      type: "article",
      publishedTime: seo.publishedAt,
      modifiedTime: seo.updatedAt,
      authors: [post.author],
      section: post.category,
      tags: seo.keywords,
      images: [
        {
          url: ogImage,
          alt: seo.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.seoTitle,
      description: seo.metaDescription,
      images: [ogImage],
    },
  };
}

// Enable static pre-rendering at build time for instant loading
export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts();
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error("Failed to generate static params for blog posts:", error);
    return [];
  }
}

export const dynamic = "force-dynamic";
export const dynamicParams = true;
export const revalidate = 0;

export default async function BlogPostPage({ params }) {
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(params.slug),
    getBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const seo = getBlogSeoMeta(post);

  const sameCategoryPosts = allPosts.filter(
    (p) => p.id !== post.id && p.category === post.category
  );
  const otherPosts = allPosts.filter(
    (p) => p.id !== post.id && p.category !== post.category
  );
  const relatedPosts = [...sameCategoryPosts, ...otherPosts].slice(0, 3);

  const dateStr = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Draft";

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.featured_image
    ? post.featured_image.startsWith("http")
      ? post.featured_image
      : `${SITE_URL}${encodeURI(post.featured_image)}`
    : `${SITE_URL}/images/logo/seven-spices-og.png`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: seo.metaDescription,
    image: [imageUrl],
    datePublished: seo.publishedAt,
    dateModified: seo.updatedAt,
    author: {
      "@type": "Organization",
      name: post.author || "TheSevenSpice Export Desk",
      url: SITE_URL,
    },
    ...(seo.reviewerPerson
      ? {
          reviewedBy: {
            "@type": "Person",
            name: seo.reviewerPerson.name,
            jobTitle: seo.reviewerPerson.jobTitle,
            worksFor: { "@type": "Organization", name: "TheSevenSpice", url: SITE_URL },
          },
        }
      : seo.reviewer
      ? {
          reviewedBy: {
            "@type": "Organization",
            name: seo.reviewer,
            url: `${SITE_URL}/about`,
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: "TheSevenSpice",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    seo.faqs && seo.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div className="bg-background pb-stack-lg">
      {/* JSON-LD Structured Data: Article, BreadcrumbList, and optional FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Article Navigation & Header */}
      <section className="bg-surface border-b border-on-surface/10 py-10 md:py-12 bg-subtle-pattern">
        <div className="max-w-4xl mx-auto px-margin-mobile">
          {/* Visible Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-on-surface-variant font-medium">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} className="text-on-surface-variant/50" />
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} className="text-on-surface-variant/50" />
              </li>
              <li className="text-primary font-semibold truncate max-w-[240px] sm:max-w-md" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          <span className="bg-secondary/15 text-primary text-xs uppercase font-bold px-3 py-1 rounded inline-block">
            {post.category}
          </span>

          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mt-4 mb-6 leading-tight break-words">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-on-surface-variant font-semibold">
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-secondary shrink-0" /> {dateStr}
            </span>
            <span className="flex items-center gap-2">
              <User size={15} className="text-secondary shrink-0" /> {post.author}
            </span>
            {(seo.reviewerPerson || seo.reviewer) && (
              <span className="flex items-center gap-2 text-xs bg-surface-container px-2.5 py-1 rounded border border-on-surface/10">
                <ShieldCheck size={14} className="text-secondary shrink-0" /> Reviewed by: {seo.reviewerPerson ? `${seo.reviewerPerson.name}, ${seo.reviewerPerson.jobTitle}` : seo.reviewer}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Featured Image Frame */}
      {post.featured_image && (
        <div className="max-w-4xl mx-auto px-margin-mobile -mt-6 md:-mt-8 relative z-10">
          <div className="relative w-full aspect-[16/9] rounded-lg border border-on-surface/10 overflow-hidden shadow-md bg-surface-container">
            <Image
              src={post.featured_image}
              alt={seo.featuredImageAlt || "Featured image"}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              quality={90}
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="max-w-4xl mx-auto px-margin-mobile mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Article content (8 cols on desktop) */}
        <article className="lg:col-span-8 flex flex-col gap-6 min-w-0">
          <div
            className="wp-content max-w-none break-words"
            dangerouslySetInnerHTML={{ __html: addTableDataLabels(post.content) }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="border-t border-on-surface/10 pt-6 mt-4 flex flex-wrap items-center gap-2">
              <Tag size={14} className="text-on-surface-variant/60" />
              <span className="text-xs text-on-surface-variant/60 font-semibold mr-2">TAGS:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-surface-container border border-on-surface/10 px-2.5 py-1 rounded text-xs text-on-surface-variant font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="pt-2">
            <Link
              href="/blog"
              className="text-secondary font-label-md text-xs hover:text-primary inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> Back to All Sourcing Guides
            </Link>
          </div>

          {/* Direct Article Message Form */}
          <BlogMessageForm blogSlug={post.slug} blogTitle={post.title} />
        </article>

        {/* Sidebar / Related Posts & Conversion Paths (4 cols on desktop) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-low border border-on-surface/10 rounded-lg p-6">
            <h2 className="font-title-lg text-title-lg text-primary border-b border-on-surface/10 pb-3 mb-4">
              Related Guides
            </h2>

            {relatedPosts.length > 0 ? (
              <div className="space-y-4">
                {relatedPosts.map((rPost) => (
                  <Link
                    key={rPost.id}
                    href={`/blog/${rPost.slug}`}
                    className="group border-b border-on-surface/5 pb-4 last:border-b-0 last:pb-0 block cursor-pointer"
                  >
                    <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider block mb-1">
                      {rPost.category}
                    </span>
                    <span className="font-semibold text-sm text-primary group-hover:text-secondary leading-tight block line-clamp-2 transition-colors break-words">
                      {rPost.title}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-on-surface-variant/80 font-semibold">
                More sourcing guides coming soon.
              </p>
            )}
          </div>

          {/* B2B Sample & RFQ CTA Widget */}
          <div className="bg-primary text-on-primary rounded-lg p-6 relative overflow-hidden flex flex-col gap-4 shadow-sm">
            <div className="absolute inset-0 bg-subtle-pattern opacity-10 pointer-events-none"></div>
            <h2 className="font-title-lg text-on-primary font-bold relative z-10 leading-tight">
              Export &amp; Sample Desk
            </h2>
            <p className="text-xs text-on-primary/85 relative z-10 leading-relaxed">
              Request batch COA specifications, pre-shipment samples, or FOB/CIF container quotations from Karachi.
            </p>
            <div className="flex flex-col gap-2.5 relative z-10">
              <Link
                href="/contact?type=rfq"
                className="bg-secondary-container text-on-secondary-container font-label-md text-xs px-4 py-2.5 rounded hover:opacity-90 transition-all text-center block"
              >
                Request Bulk Quote (RFQ)
              </Link>
              <Link
                href="/contact?type=sample"
                className="border border-on-primary/30 text-on-primary font-label-md text-xs px-4 py-2.5 rounded hover:bg-on-primary/10 transition-all text-center block"
              >
                Request Pre-Shipment Sample
              </Link>
              <Link
                href="/products"
                className="text-[11px] text-secondary-fixed hover:underline text-center pt-1 block"
              >
                Browse Wholesale Spice Catalog →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
