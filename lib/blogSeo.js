/**
 * SEO, AEO, Reviewer, and Structured Data helpers for TheSevenSpice B2B Blog.
 * Provides curated metadata overrides per slug and automatic HTML FAQ extraction
 * so both seeded articles and future Admin-created posts get full SEO + Schema support.
 */

export const BLOG_SEO_REGISTRY = {
  "importing-spices-from-pakistan": {
    seoTitle: "Importing Spices from Pakistan: B2B Guide",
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
    seoTitle: "How to Verify Spice Purity: Lab COA Guide",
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
    seoTitle: "Sourcing Spices from Pakistan: Region Guide",
    metaDescription:
      "Source spices from Pakistan's origin regions: Kunri red chilli, Kasur methi and turmeric, Khewra pink salt. Harvest calendar, quality risks and B2B tips.",
    keyphrase: "sourcing spices from Pakistan",
    keywords: [
      "sourcing spices from Pakistan",
      "Pakistan spice regions",
      "Kunri red chilli",
      "Kunri chilli market Sindh",
      "Kasuri methi origin Kasur",
      "Pakistani turmeric Punjab",
      "Khewra Salt Mine Himalayan pink salt",
      "is Himalayan pink salt from the Himalayas",
      "spice harvest season Pakistan",
      "bulk spices from Pakistan",
      "Pakistan B2B spice sourcing"
    ],
    reviewer: "Sourcing & Procurement Desk, TheSevenSpice",
    featuredImageAlt: "Dried red chillies, turmeric, whole spices and Khewra Himalayan pink salt with a map of Pakistan sourcing regions",
    updatedAt: "2026-12-06T00:00:00.000Z",
    faqs: [
      {
        q: "Which regions of Pakistan produce the best spices?",
        a: "Kunri in Sindh is Pakistan's best-known red chilli region, Kasur in Punjab is the origin of Kasuri methi and an important turmeric area, and the Khewra Salt Mine in Punjab's Salt Range is the leading source of Himalayan pink salt. Garlic is grown across Punjab and Khyber Pakhtunkhwa."
      },
      {
        q: "Is Himalayan pink salt actually from the Himalayas?",
        a: "No. \"Himalayan pink salt\" is a trade name. The salt is mined in the Salt Range of Punjab, Pakistan—most notably at the Khewra Salt Mine—which lies well south of the Himalayas. Its pink color comes from natural trace minerals, mainly iron oxides."
      },
      {
        q: "Why is Kunri famous for red chilli?",
        a: "Kunri, in Sindh's Umerkot District, sits in a hot, irrigated chilli-growing belt and hosts one of Asia's largest dried red chilli markets. It is known for varieties such as Dandicut and Longi, valued for deep red color and balanced heat."
      },
      {
        q: "What is Kasuri methi?",
        a: "Kasuri methi is dried fenugreek leaf named after Kasur, Punjab, where it has long been grown. Shade-dried Kasuri methi is valued for its strong, bittersweet aroma in curries, gravies, and flatbreads."
      },
      {
        q: "When is the best time to buy spices from Pakistan?",
        a: "Contract close to each crop's harvest: red chilli from roughly October to January, Kasuri methi from about December to March, turmeric from about January to March, and garlic in spring. Himalayan pink salt is mined year-round, so it can be ordered at any time."
      },
      {
        q: "How can I verify that spices really come from a specific Pakistani region?",
        a: "Ask for lot-level traceability linking the batch code to its harvest region and processing date, a Certificate of Origin from a Pakistani Chamber of Commerce, and a batch COA. For pink salt, ask for documentation naming the mine or Salt Range origin."
      }
    ]
  },
  "aflatoxin-in-red-chilli-limits-testing-guide": {
    seoTitle: "Aflatoxin in Red Chilli: Limits & Testing",
    metaDescription:
      "EU limits for aflatoxin in chilli are 5 µg/kg B1 and 10 µg/kg total; the FDA uses 20 µg/kg. Learn how chilli is tested, how to read a COA, and what to ask.",
    keyphrase: "aflatoxin in red chilli",
    keywords: [
      "aflatoxin in red chilli",
      "aflatoxin limit chilli",
      "EU aflatoxin limit spices",
      "FDA aflatoxin limit spices",
      "aflatoxin B1 limit chilli powder",
      "aflatoxin test for chilli",
      "HPLC aflatoxin test",
      "ochratoxin A chilli",
      "Pakistani red chilli aflatoxin",
      "how to read spice COA",
      "ASTA colour value chilli",
      "aflatoxin in turmeric"
    ],
    reviewer: "Quality Assurance & Food Safety Desk, TheSevenSpice",
    reviewerPerson: { name: "Shan Elahi", jobTitle: "QA Expert" },
    featuredImageAlt: "Dried red chillies and chilli powder beside lab test tubes and a magnifying glass for aflatoxin testing",
    updatedAt: "2026-12-20T00:00:00.000Z"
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
    reviewerPerson: preset.reviewerPerson || null,
    featuredImageAlt: preset.featuredImageAlt || post.title,
    publishedAt: post.published_at || post.created_at || "2026-12-02T00:00:00.000Z",
    updatedAt: preset.updatedAt || post.published_at || post.created_at || "2026-12-02T00:00:00.000Z",
    faqs
  };
}

/**
 * Adds data-label="<column header>" to every body cell of each table in post HTML,
 * so tables can render as labelled stacked cards on mobile. Works for tables with a
 * <thead> or with a header row of <th> cells as the first row (editor-made tables).
 */
export function addTableDataLabels(html = "") {
  const escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

  return String(html || "").replace(/<table\b[\s\S]*?<\/table>/gi, (table) => {
    const rows = table.match(/<tr\b[\s\S]*?<\/tr>/gi) || [];
    const thead = table.match(/<thead\b[\s\S]*?<\/thead>/i);
    const headerRow = thead
      ? (thead[0].match(/<tr\b[\s\S]*?<\/tr>/i) || [thead[0]])[0]
      : rows.find((row) => /<th\b/i.test(row) && !/<td\b/i.test(row));
    if (!headerRow) return table;

    const labels = [...headerRow.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => stripHtml(m[1]));
    if (labels.length === 0) return table;

    return table.replace(/<tr\b[\s\S]*?<\/tr>/gi, (row) => {
      if (row === headerRow || !/<td\b/i.test(row)) return row;
      let index = 0;
      return row.replace(/<(td|th)\b([^>]*)>/gi, (tag, name, attrs) => {
        const label = labels[index++];
        if (!label || /\bdata-label=/i.test(attrs)) return tag;
        return `<${name}${attrs} data-label="${escapeAttr(label)}">`;
      });
    });
  });
}
