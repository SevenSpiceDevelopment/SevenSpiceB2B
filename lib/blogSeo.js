/**
 * SEO, AEO, Reviewer, and Structured Data helpers for TheSevenSpice B2B Blog.
 * Provides curated metadata overrides per slug and automatic HTML FAQ extraction
 * so both seeded articles and future Admin-created posts get full SEO + Schema support.
 */

export const BLOG_SEO_REGISTRY = {
  "importing-spices-from-pakistan": {
    seoTitle: "Importing Spices from Pakistan: B2B Buyer's Guide (2026)",
    metaDescription:
      "Learn how to import spices from Pakistan: supplier verification, pre-shipment samples, MOQs, FOB/CIF Incoterms, customs documents, and batch COA checks.",
    keyphrase: "importing spices from Pakistan",
    keywords: [
      "importing spices from Pakistan",
      "how to import spices from Pakistan",
      "Pakistan spice exporter",
      "bulk spice supplier Pakistan",
      "spice export documents Pakistan",
      "spice Certificate of Analysis COA",
      "FOB Karachi spices",
      "Port Qasim spice export"
    ],
    reviewer: "Quality Assurance & Export Compliance Desk, TheSevenSpice",
    updatedAt: "2026-12-02T00:00:00.000Z",
    faqs: [
      {
        q: "What is the MOQ for importing spices from Pakistan?",
        a: "At TheSevenSpice, trial wholesale MOQs start at 100 kg for dehydrated methi leaves, 150 kg for garlic powder, 200 kg for turmeric powder, and 500 kg for Himalayan pink salt, scaling up to full 20ft and 40ft container loads (FCL). Exact terms are confirmed in your written quotation."
      },
      {
        q: "Can I get a sample before placing a bulk order?",
        a: "Yes. B2B buyers can request pre-shipment samples alongside product specification sheets to evaluate aroma, color, granulation, and laboratory compliance before confirming a bulk shipment."
      },
      {
        q: "What documents are needed to clear customs when importing spices?",
        a: "Standard export shipments require a Commercial Invoice, Packing List, Certificate of Origin, Phytosanitary Certificate, Bill of Lading or Air Waybill, and a batch Certificate of Analysis (COA). Destination food-safety authorities may require additional permits or prior notice."
      },
      {
        q: "Should I use FOB or CIF shipping terms?",
        a: "FOB (Karachi Port or Port Qasim) gives you control over ocean freight rates and marine insurance through your nominated forwarder. CIF is simpler because the exporter arranges freight and marine insurance to your destination port. Both apply to sea freight only; for air cargo, ask about CPT or CIP."
      },
      {
        q: "How long does shipping from Pakistan take?",
        a: "Standard order preparation, quality testing, and export clearance typically take 7 to 14 business days, while total transit time depends on freight mode (sea or air), destination port, and customs clearance."
      }
    ]
  },
  "how-commercial-kitchens-test-spice-purity": {
    seoTitle: "How to Verify Spice Purity: Screening Checks vs. Lab COA Testing",
    metaDescription:
      "Understand the difference between quick benchtop spice screening checks and conclusive accredited laboratory COA verification for bulk B2B spice procurement.",
    keyphrase: "how to verify spice purity",
    keywords: [
      "how to verify spice purity",
      "spice purity test",
      "spice adulteration testing",
      "turmeric purity lab test",
      "spice Certificate of Analysis COA"
    ],
    reviewer: "Quality Assurance & Food Safety Desk, TheSevenSpice",
    updatedAt: "2026-12-02T00:00:00.000Z",
    faqs: [
      {
        q: "Are water dispersion tests enough to prove spice purity for commercial imports?",
        a: "No. Water dispersion and visual checks are preliminary benchtop screening methods only. They cannot detect trace synthetic dyes, heavy metals, mycotoxins, or microbial contamination—commercial buyers should always require an accredited batch Certificate of Analysis (COA)."
      },
      {
        q: "What laboratory tests confirm pure bulk turmeric powder?",
        a: "Accredited laboratory testing for bulk turmeric typically verifies moisture content, total ash, acid-insoluble ash, natural curcuminoid percentage, targeted screening against synthetic dyes (such as Metanil yellow and Sudan dyes), lead/heavy metals, and microbiological limits."
      }
    ]
  },
  "from-kunri-to-khewra-sourcing-pakistans-finest-spices": {
    seoTitle: "Sourcing Spices & Pink Salt from Pakistan: Origin Regions Explained",
    metaDescription:
      "Explore Pakistan's premier spice and mineral regions—from Khewra's Himalayan pink salt reserves to Kasur's aromatic fenugreek belt—for B2B procurement.",
    keyphrase: "sourcing spices from Pakistan",
    keywords: [
      "sourcing spices from Pakistan",
      "Khewra Himalayan pink salt origin",
      "Kasuri methi Punjab origin",
      "Pakistan B2B spice sourcing"
    ],
    reviewer: "Sourcing & Procurement Desk, TheSevenSpice",
    updatedAt: "2026-12-02T00:00:00.000Z"
  }
};

/**
 * Strips HTML tags and normalizes whitespace into clean plain text.
 */
export function stripHtml(html = "") {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extracts a clean 155-character meta description without cutting mid-word.
 */
export function buildCleanExcerpt(html = "", maxLength = 155) {
  const plain = stripHtml(html);
  if (plain.length <= maxLength) return plain;
  const truncated = plain.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 80 ? truncated.slice(0, lastSpace) : truncated).replace(/[.,;:!?-]+$/, "") + "...";
}

/**
 * Automatically parses <h3>Question?</h3><p>Answer</p> pairs inside an FAQ section
 * if a post is not hardcoded in BLOG_SEO_REGISTRY.
 */
export function extractFaqsFromHtml(html = "") {
  const content = String(html || "");
  const faqSectionMatch = content.match(/<h2[^>]*>[^<]*(?:frequently asked questions|faq)[^<]*<\/h2>([\s\S]*?)(?=<h2[^>]*>|$)/i);
  if (!faqSectionMatch) return [];

  const sectionHtml = faqSectionMatch[1];
  const faqs = [];
  const pairRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = pairRegex.exec(sectionHtml)) !== null) {
    const q = stripHtml(match[1]);
    const a = stripHtml(match[2]);
    if (q && a) {
      faqs.push({ q, a });
    }
  }
  return faqs;
}

/**
 * Returns unified SEO & Schema metadata for any blog post.
 */
export function getBlogSeoMeta(post) {
  if (!post) return null;
  const preset = BLOG_SEO_REGISTRY[post.slug] || {};
  const faqs = preset.faqs && preset.faqs.length > 0 ? preset.faqs : extractFaqsFromHtml(post.content);
  const tagKeywords = Array.isArray(post.tags) ? post.tags : [];
  const keywords = Array.from(new Set([...(preset.keywords || []), ...tagKeywords])).filter(Boolean);

  return {
    seoTitle: preset.seoTitle || post.title,
    metaDescription: preset.metaDescription || buildCleanExcerpt(post.content, 155),
    keyphrase: preset.keyphrase || tagKeywords[0] || "",
    keywords,
    reviewer: preset.reviewer || null,
    publishedAt: post.published_at || post.created_at || "2026-12-02T00:00:00.000Z",
    updatedAt: preset.updatedAt || post.published_at || post.created_at || "2026-12-02T00:00:00.000Z",
    faqs
  };
}
