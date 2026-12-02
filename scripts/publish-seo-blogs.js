const { loadEnvConfig } = require("@next/env");
loadEnvConfig(process.cwd());

const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const importingSpicesHtml = `<p><strong>To import spices from Pakistan</strong>, verify the exporter's registration and processing standards, confirm product-grade specifications and minimum order quantities (MOQs), evaluate a pre-shipment sample alongside a batch Certificate of Analysis (COA), agree on Incoterms (such as FOB Karachi/Port Qasim or CIF), and ensure full export clearance documentation—including a Commercial Invoice, Packing List, Certificate of Origin, and Phytosanitary Certificate.</p>

<h2>Key Trade Terms Defined</h2>
<ul>
  <li><strong>Certificate of Analysis (COA):</strong> A batch-specific laboratory report confirming that the exact lot meets agreed physical, chemical, moisture, and microbiological specifications.</li>
  <li><strong>Phytosanitary Certificate:</strong> An official plant-health document issued by Pakistan's Department of Plant Protection confirming agricultural goods meet the importing country's plant-health requirements.</li>
  <li><strong>Certificate of Origin (COO):</strong> A trade document issued via a Pakistani Chamber of Commerce certifying that the goods were grown, mined, or processed in Pakistan.</li>
  <li><strong>FOB (Free on Board):</strong> The exporter delivers cleared cargo on board the vessel at the named port of shipment (Karachi Port or Port Qasim); the buyer assumes ocean freight and marine insurance from that point. Sea freight only.</li>
  <li><strong>CIF (Cost, Insurance, and Freight):</strong> The exporter arranges and pays for the goods, marine insurance, and ocean freight to the named destination port. Sea freight only; for air cargo, buyers commonly use CPT or CIP.</li>
  <li><strong>MOQ (Minimum Order Quantity):</strong> The smallest commercial order volume accepted per product or packaging format.</li>
</ul>

<h2>Why Source Spices &amp; Mineral Salt from Pakistan?</h2>
<p>Pakistan is an established origin for culinary spices, dehydrated herbs, and unrefined mineral salt supplied to food manufacturers, seasoning blenders, wholesalers, importers, and private-label brands worldwide—most notably Khewra's ancient rock salt reserves and Punjab's aromatic fenugreek belt in Kasur.</p>
<p>TheSevenSpice supplies B2B buyers across four core export product lines:</p>
<ul>
  <li><a href="/products/turmeric-powder"><strong>Turmeric Powder (Haldi):</strong></a> Slow-milled <em>Curcuma longa</em> (80–100 mesh, max 8.0% moisture, 3.0%–4.5% natural curcumin, MOQ 200 kg), free from synthetic colorants or fillers.</li>
  <li><a href="/products/garlic-powder"><strong>Garlic Powder:</strong></a> Dehydrated <em>Allium sativum</em> (80–100 mesh, max 6.0% moisture, MOQ 150 kg) packed in vacuum-sealed aluminum foil barrier liners inside master cartons.</li>
  <li><a href="/products/methi-leaves"><strong>Dehydrated Methi (Fenugreek) Leaves:</strong></a> Shade-dried Kasuri Methi from Kasur, Punjab (max 7.0% moisture, &lt;0.5% foreign matter, MOQ 100 kg).</li>
  <li><a href="/products/himalayan-pink-salt"><strong>Himalayan Pink Salt:</strong></a> Unrefined food-grade halite from the Khewra Salt Range, Punjab (98.5%–99.2% NaCl, fine 0.2–0.8 mm and coarse 2.0–5.0 mm grades, MOQ 500 kg up to 1 MT bulk jumbo bags).</li>
</ul>
<p>View full technical specification sheets in our <a href="/products">Wholesale Product Catalog</a>.</p>

<h2>Step-by-Step Process to Import Spices from Pakistan</h2>

<h3>1. Verify the Supplier &amp; Send an Inquiry</h3>
<p>Confirm the exporter's business registration, optical Sortex and cleaning capabilities, and food-safety governance. Send a structured inquiry stating the target spice, mesh or crystal size, packaging format, order volume, and destination port.</p>

<h3>2. Request &amp; Evaluate a Pre-Shipment Sample</h3>
<p>Before committing to a pallet or container load, request a pre-shipment sample to test aroma, color, moisture, and granulation in your own kitchen or lab alongside the supplier's product specification sheet.</p>

<h3>3. Confirm Specifications, Packaging &amp; Incoterms</h3>
<p>Lock in grade parameters, bulk packaging (20–25 kg moisture-barrier lined sacks/cartons or 1 MT jumbo totes), MOQ, unit pricing, palletization or fumigation rules, lead time (typically 7–14 business days for standard orders), and Incoterms (FOB, CFR, or CIF).</p>

<h3>4. Prepare Export &amp; Customs Documentation</h3>
<p>Your exporter compiles the commercial, origin, plant-health, and batch laboratory documents. Always verify destination-specific entry permits or prior-notice filings with your customs broker before vessel loading.</p>

<h3>5. Port Loading &amp; Freight Dispatch</h3>
<p>Containerized and LCL sea shipments depart from Port Qasim or Karachi Port, while urgent commercial lots can be dispatched by air freight.</p>

<h2>Export &amp; Import Documentation Checklist</h2>
<div class="table-responsive" role="region" aria-label="Export and import documentation checklist" tabindex="0">
  <table>
    <caption>Standard export and customs clearance documents for importing spices from Pakistan</caption>
    <thead>
      <tr>
        <th scope="col">Document</th>
        <th scope="col">Issued By</th>
        <th scope="col">Purpose in Customs &amp; Procurement</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Commercial Invoice</strong></td>
        <td>Exporter</td>
        <td>States product description, HS code, quantity, unit value, and Incoterms for customs valuation.</td>
      </tr>
      <tr>
        <td><strong>Packing List</strong></td>
        <td>Exporter</td>
        <td>Lists bag/carton counts, net and gross weights, and pallet dimensions for port handling and inspection.</td>
      </tr>
      <tr>
        <td><strong>Certificate of Origin (COO)</strong></td>
        <td>Chamber of Commerce (Pakistan)</td>
        <td>Certifies Pakistani origin for tariff determination and bilateral trade agreements.</td>
      </tr>
      <tr>
        <td><strong>Phytosanitary Certificate</strong></td>
        <td>Department of Plant Protection</td>
        <td>Confirms plant-based spices and herbs meet destination plant-health and quarantine rules.</td>
      </tr>
      <tr>
        <td><strong>Batch Certificate of Analysis (COA)</strong></td>
        <td>Exporter / Accredited Lab</td>
        <td>Verifies lot-specific moisture, ash, purity, and microbiological test parameters.</td>
      </tr>
      <tr>
        <td><strong>Bill of Lading / Air Waybill</strong></td>
        <td>Shipping Line / Air Carrier</td>
        <td>Acts as the freight contract (and document of title for ocean Bills of Lading).</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Depending on your market, Halal, HACCP, or ISO 22000 documentation—or importer filings such as US FDA Prior Notice—may also be required. Confirm exact entry rules with your importer of record.</p>

<h2>Quality Verification &amp; Destination Compliance</h2>
<p>Separate <strong>product-wide specifications</strong> (the baseline standard for a grade) from <strong>batch-specific test results</strong> (laboratory data for the exact lot being shipped). Always review the batch COA prior to dispatch:</p>
<ul>
  <li>Moisture content and water activity</li>
  <li>Total ash and acid-insoluble ash</li>
  <li>Verification against synthetic adulterants (such as Metanil yellow or Sudan dyes in ground spices)</li>
  <li>Microbiological limits (Total Plate Count, Yeast &amp; Mold, <em>Salmonella</em>)</li>
  <li>Regulated contaminant limits—pesticide MRLs, aflatoxins, and heavy metals—according to US FDA, EU, UK FSA, or GCC standards</li>
</ul>
<p>Learn more about our optical Sortex cleaning, farm-to-freight traceability, and Halal/HACCP standards on our <a href="/about">About &amp; Quality Governance</a> page, or read our guide on <a href="/blog/how-commercial-kitchens-test-spice-purity">Spice Purity Screening vs. Accredited Lab COA Testing</a>.</p>

<h2>Packaging, Shipping &amp; MOQ Summary</h2>
<ul>
  <li><strong>Trial &amp; Wholesale MOQs:</strong> 100 kg (<a href="/products/methi-leaves">Methi Leaves</a>), 150 kg (<a href="/products/garlic-powder">Garlic Powder</a>), 200 kg (<a href="/products/turmeric-powder">Turmeric Powder</a>), and 500 kg (<a href="/products/himalayan-pink-salt">Himalayan Pink Salt</a>), scaling up to 20ft and 40ft FCL shipments.</li>
  <li><strong>Bulk Export Packaging:</strong> Multi-ply Kraft paper sacks with food-grade poly liners, vacuum-sealed aluminum foil barrier cartons, poly-woven bags, or 1 MT jumbo bags. Custom private-label formats are quoted on request.</li>
  <li><strong>Ports &amp; Lead Times:</strong> Exported via Port Qasim and Karachi Port on FOB, CFR, or CIF terms, with standard preparation lead times of 7–14 business days confirmed in your written quotation.</li>
</ul>

<h2>Frequently Asked Questions</h2>

<h3>What is the MOQ for importing spices from Pakistan?</h3>
<p>At TheSevenSpice, trial wholesale MOQs start at 100 kg for dehydrated methi leaves, 150 kg for garlic powder, 200 kg for turmeric powder, and 500 kg for Himalayan pink salt, scaling up to full 20ft and 40ft container loads (FCL). Exact terms are confirmed in your written quotation.</p>

<h3>Can I get a sample before placing a bulk order?</h3>
<p>Yes. B2B buyers can request pre-shipment samples alongside product specification sheets to evaluate aroma, color, granulation, and laboratory compliance before confirming a bulk shipment.</p>

<h3>What documents are needed to clear customs when importing spices?</h3>
<p>Standard export shipments require a Commercial Invoice, Packing List, Certificate of Origin, Phytosanitary Certificate, Bill of Lading or Air Waybill, and a batch Certificate of Analysis (COA). Destination food-safety authorities may require additional permits or prior notice.</p>

<h3>Should I use FOB or CIF shipping terms?</h3>
<p>FOB (Karachi Port or Port Qasim) gives you control over ocean freight rates and marine insurance through your nominated forwarder. CIF is simpler because the exporter arranges freight and marine insurance to your destination port. Both apply to sea freight only; for air cargo, ask about CPT or CIP.</p>

<h3>How long does shipping from Pakistan take?</h3>
<p>Standard order preparation, quality testing, and export clearance typically take 7 to 14 business days, while total transit time depends on freight mode (sea or air), destination port, and customs clearance.</p>

<h2>References</h2>
<ol>
  <li>Trade Development Authority of Pakistan (TDAP) — Official Export Guidance (<a href="https://tdap.gov.pk" target="_blank" rel="noopener noreferrer">tdap.gov.pk</a>)</li>
  <li>Department of Plant Protection (DPP), Ministry of National Food Security &amp; Research, Pakistan — Phytosanitary Certification</li>
  <li>International Chamber of Commerce (ICC) — Incoterms® 2020 Rules</li>
  <li>Destination Food Safety Authorities (US FDA, European Commission Food Safety, UK FSA, GCC Standardization Organization)</li>
</ol>

<h2>Ready to Source Spices from Pakistan?</h2>
<p>Whether you need bulk <a href="/products/turmeric-powder">turmeric powder</a>, <a href="/products/garlic-powder">garlic powder</a>, <a href="/products/methi-leaves">dehydrated methi leaves</a>, or <a href="/products/himalayan-pink-salt">Himalayan pink salt</a>, our export desk in Karachi provides specification sheets, batch documentation, and tailored FOB/CIF quotations.</p>
<p><a href="/contact?type=sample"><strong>Request a Pre-Shipment Sample</strong></a> &nbsp;|&nbsp; <a href="/contact?type=rfq"><strong>Request a Bulk Quote (RFQ)</strong></a></p>`;

const correctedPurityHtml = `<p><strong>To verify bulk spice purity accurately</strong>, B2B buyers must rely on accredited laboratory testing documented on a batch-specific Certificate of Analysis (COA)—measuring moisture, total and acid-insoluble ash, natural active compounds (such as curcuminoids), heavy metals, mycotoxins, microbiological safety, and the absence of synthetic dyes. Quick kitchen or benchtop water checks are useful <strong>preliminary screening indicators only</strong> and are never a substitute for conclusive laboratory verification.</p>

<h2>Screening Checks vs. Conclusive Laboratory Verification</h2>
<p>In commercial food manufacturing, spice adulteration—such as starch fillers, chalk, excess stalk matter, or illegal synthetic dyes like Metanil yellow and Sudan I–IV—creates serious food-safety, regulatory, and recall risks. Procurement and QA teams use two distinct tiers of evaluation:</p>

<div class="table-responsive" role="region" aria-label="Comparison of benchtop screening vs laboratory verification" tabindex="0">
  <table>
    <caption>Benchtop visual screening compared with accredited laboratory COA verification</caption>
    <thead>
      <tr>
        <th scope="col">Evaluation Tier</th>
        <th scope="col">What It Can Flag</th>
        <th scope="col">Limitations</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Preliminary Benchtop Screening</strong></td>
        <td>Gross visual foreign matter, obvious water-soluble dye streaks, clumping from excess moisture, off-odors.</td>
        <td><strong>Not conclusive.</strong> Cannot detect low-level synthetic dyes, aflatoxins, pesticide residues, heavy metals, or pathogens like <em>Salmonella</em>.</td>
      </tr>
      <tr>
        <td><strong>Accredited Laboratory Testing (Batch COA)</strong></td>
        <td>Exact moisture %, total/acid-insoluble ash, HPLC/spectrophotometric curcumin %, LC-MS/MS synthetic dye screening, heavy metals (Pb, As, Cd), and full microbiology.</td>
        <td>Requires representative lot sampling and accredited lab turnaround prior to shipment release.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Preliminary Benchtop Screening Checks (Intake Spot-Checks Only)</h2>
<p>Receiving kitchens and QA desks sometimes run rapid visual checks on incoming samples as a first-pass filter before sending lots for formal lab analysis:</p>
<ul>
  <li><strong>Water Dispersion Check for Ground Spices:</strong> Sprinkling a small pinch of <a href="/products/turmeric-powder">turmeric powder</a> onto still warm water can reveal gross water-soluble colorant contamination if bright, artificial streaks appear immediately on the surface. However, fat-soluble illegal dyes (such as Sudan dyes) and low-ppm adulterants will <em>not</em> show up in water—making lab testing mandatory.</li>
  <li><strong>Visual &amp; Sieve Inspection for Dried Herbs:</strong> Inspecting <a href="/products/methi-leaves">dehydrated methi (fenugreek) leaves</a> under bright light helps spot excess woody stems, yellowed foliage, or field grit prior to moisture and ash testing.</li>
  <li><strong>Dissolution Check for Mineral Salt:</strong> Dissolving <a href="/products/himalayan-pink-salt">Himalayan pink salt</a> in warm demineralized water checks for insoluble sand or mechanical debris, while trace mineral composition and food-grade NaCl purity (98.5%–99.2%) require analytical verification.</li>
</ul>

<h2>Mandatory Parameters on a Commercial Spice COA</h2>
<p>Before approving any wholesale spice shipment, procurement teams should verify these core analytical lines on the batch COA:</p>
<ul>
  <li><strong>Moisture Content:</strong> Keeps powders free-flowing and inhibits mold growth (for example, max 8.0% in our <a href="/products/turmeric-powder">turmeric powder</a> and max 6.0% in our <a href="/products/garlic-powder">garlic powder</a>).</li>
  <li><strong>Total Ash &amp; Acid-Insoluble Ash:</strong> Elevated acid-insoluble ash indicates siliceous matter (sand, soil, or mineral dust) from poor pre-milling cleaning.</li>
  <li><strong>Active Marker Compounds:</strong> Such as natural curcuminoid content (3.0%–4.5% in export-grade turmeric fingers) measured via ASTA spectrophotometry or HPLC.</li>
  <li><strong>Adulterant &amp; Dye Absence:</strong> Targeted laboratory confirmation of zero synthetic colorants (Metanil yellow, lead chromate, Sudan dyes) or foreign starches.</li>
  <li><strong>Microbiological &amp; Contaminant Limits:</strong> Total Plate Count, Yeast &amp; Mold, <em>E. coli</em>, <em>Salmonella</em> absence, aflatoxins, and destination-market MRLs.</li>
</ul>

<p>Learn how these checks fit into a complete export shipment in our <a href="/blog/importing-spices-from-pakistan">Importing Spices from Pakistan: B2B Buyer's Guide</a>, or review our optical Sortex and HACCP workflow on our <a href="/about">About &amp; Quality Governance</a> page.</p>

<h2>Frequently Asked Questions</h2>

<h3>Are water dispersion tests enough to prove spice purity for commercial imports?</h3>
<p>No. Water dispersion and visual checks are preliminary benchtop screening methods only. They cannot detect trace synthetic dyes, heavy metals, mycotoxins, or microbial contamination—commercial buyers should always require an accredited batch Certificate of Analysis (COA).</p>

<h3>What laboratory tests confirm pure bulk turmeric powder?</h3>
<p>Accredited laboratory testing for bulk turmeric typically verifies moisture content, total ash, acid-insoluble ash, natural curcuminoid percentage, targeted screening against synthetic dyes (such as Metanil yellow and Sudan dyes), lead/heavy metals, and microbiological limits.</p>

<h2>References</h2>
<ol>
  <li>American Spice Trade Association (ASTA) — Official Analytical Methods &amp; Cleanliness Specifications for Spices</li>
  <li>Codex Alimentarius Commission (FAO/WHO) — Code of Hygienic Practice for Low-Moisture Foods &amp; Culinary Herbs/Spices</li>
  <li>ISO 928 / ISO 930 — Spices and Condiments: Determination of Total Ash and Acid-Insoluble Ash</li>
</ol>

<h2>Request Verified Samples &amp; Batch Specifications</h2>
<p>TheSevenSpice supplies optical Sortex-cleaned, lab-verified bulk <a href="/products/turmeric-powder">turmeric powder</a>, <a href="/products/garlic-powder">garlic powder</a>, <a href="/products/methi-leaves">Kasuri methi leaves</a>, and <a href="/products/himalayan-pink-salt">Himalayan pink salt</a> with complete export documentation.</p>
<p><a href="/contact?type=sample"><strong>Request a Sample &amp; Spec Sheet</strong></a> &nbsp;|&nbsp; <a href="/contact?type=rfq"><strong>Request a Bulk Quote (RFQ)</strong></a></p>`;

const postsToUpsert = [
  {
    id: "b_importing_pakistan",
    title: "Importing Spices from Pakistan: A B2B Buyer's Guide",
    slug: "importing-spices-from-pakistan",
    content: importingSpicesHtml,
    featured_image: "/images/turmeric_mortar.png",
    category: "Sourcing & Logistics",
    tags: [
      "importing spices from Pakistan",
      "Pakistan spice exporter",
      "spice COA",
      "FOB Karachi",
      "wholesale spices"
    ],
    author: "TheSevenSpice Export Desk",
    is_published: true,
    published_at: "2026-12-02T12:00:00.000Z"
  },
  {
    id: "b_spice_purity",
    title: "How to Verify Spice Purity: Screening Checks vs. Accredited Lab COA Testing",
    slug: "how-commercial-kitchens-test-spice-purity",
    content: correctedPurityHtml,
    featured_image: "/images/turmeric_mortar.png",
    category: "Quality & Testing",
    tags: [
      "how to verify spice purity",
      "Quality Control",
      "spice COA",
      "Turmeric",
      "Food Safety"
    ],
    author: "TheSevenSpice Quality Assurance Desk",
    is_published: true,
    published_at: "2026-12-02T10:00:00.000Z"
  }
];

async function run() {
  console.log("Upserting SEO + AEO blog posts to Supabase...");
  for (const post of postsToUpsert) {
    const { error } = await supabase.from("blog_posts").upsert(post, { onConflict: "slug" });
    if (error) {
      // Fallback to primary key upsert if slug constraint differs
      const { error: fallbackErr } = await supabase.from("blog_posts").upsert(post);
      if (fallbackErr) {
        console.error(`Failed to upsert ${post.slug}:`, fallbackErr.message);
        process.exit(1);
      }
    }
    console.log(`✅ Published: /blog/${post.slug}`);
  }
}

module.exports = { postsToUpsert };

if (require.main === module) {
  run().catch((err) => {
    console.error("Blog publish script failed:", err);
    process.exit(1);
  });
}
