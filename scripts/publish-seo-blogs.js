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
<p>Pakistan is an established origin for culinary spices, dehydrated herbs, and unrefined mineral salt supplied to food manufacturers, seasoning blenders, wholesalers, importers, and private-label brands worldwide—most notably Khewra's ancient rock salt reserves and Punjab's aromatic fenugreek belt in Kasur. For a region-by-region overview with harvest seasons and origin-specific quality risks, read <a href="/blog/from-kunri-to-khewra-sourcing-pakistans-finest-spices">From Kunri to Khewra: Sourcing Pakistan's Finest Spices</a>.</p>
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

const kunriToKhewraHtml = `<p><strong>Sourcing spices from Pakistan</strong> works best at origin: red chilli from Kunri in Sindh, Kasuri methi and turmeric from Kasur in Punjab, and Himalayan pink salt from the Khewra Salt Mine. Contract around each region's harvest window, require lot-level traceability, and verify every shipment against a batch Certificate of Analysis (COA).</p>

<h2>Key Sourcing Terms Defined</h2>
<ul>
  <li><strong>Origin Sourcing:</strong> Buying directly from the growing or mining region (through vetted growers, aggregators, or processors) rather than through multiple layers of traders, so freshness, grade, and history of each lot are known.</li>
  <li><strong>Lot Traceability:</strong> A documented link between a shipped batch code and its harvest region, processing date, cleaning line, and laboratory report.</li>
  <li><strong>Shade-Drying:</strong> Drying leafy herbs such as methi away from direct sunlight to protect green color, chlorophyll, and volatile aroma compounds.</li>
  <li><strong>Optical Sortex Cleaning:</strong> Camera-based sorting that rejects discolored particles, stones, stalks, and foreign matter before milling or packing.</li>
  <li><strong>Halite:</strong> The mineral name for rock salt (sodium chloride). Himalayan pink salt is halite colored by natural trace minerals, mainly iron oxides.</li>
  <li><strong>Mycotoxins:</strong> Toxins produced by molds (such as aflatoxins and ochratoxin A) that can develop when crops like chilli are dried or stored in warm, humid conditions.</li>
</ul>

<h2>Pakistan's Spice &amp; Mineral Salt Origin Map</h2>
<p>Pakistan's spice trade is shaped by sharp regional differences. The hot, irrigated plains of lower Sindh suit chilli. Central Punjab's fertile soils and cool winters suit fenugreek and turmeric. The Salt Range holds some of the world's largest rock salt deposits. The table below shows where each product comes from and when it is available.</p>
<div class="table-responsive" role="region" aria-label="Pakistan spice and salt origin regions" tabindex="0">
  <table>
    <caption>Major Pakistani spice and mineral salt origins for B2B buyers</caption>
    <thead>
      <tr>
        <th scope="col">Origin Region</th>
        <th scope="col">Province</th>
        <th scope="col">Product</th>
        <th scope="col">Typical Harvest / Supply Window</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Kunri (Umerkot District)</strong></td>
        <td>Sindh</td>
        <td>Dried red chilli (whole, stemless, crushed, powder)</td>
        <td>Picking and drying from roughly October to January</td>
      </tr>
      <tr>
        <td><strong>Kasur</strong></td>
        <td>Punjab</td>
        <td><a href="/products/methi-leaves">Kasuri methi (dried fenugreek leaves)</a></td>
        <td>Winter-to-spring cuttings, roughly December to March</td>
      </tr>
      <tr>
        <td><strong>Kasur &amp; Central Punjab</strong></td>
        <td>Punjab</td>
        <td><a href="/products/turmeric-powder">Turmeric fingers and turmeric powder</a></td>
        <td>Rhizomes lifted roughly January to March, then cured, dried, and milled year-round</td>
      </tr>
      <tr>
        <td><strong>Punjab &amp; Khyber Pakhtunkhwa</strong></td>
        <td>Multiple</td>
        <td><a href="/products/garlic-powder">Garlic (for dehydrated garlic powder)</a></td>
        <td>Bulbs harvested in spring, roughly April to May, then dehydrated and milled</td>
      </tr>
      <tr>
        <td><strong>Khewra (Jhelum District, Salt Range)</strong></td>
        <td>Punjab</td>
        <td><a href="/products/himalayan-pink-salt">Himalayan pink salt</a> (fine, coarse, bulk)</td>
        <td>Mined year-round—no seasonal constraint</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Harvest windows shift with weather each year, so treat them as planning guides and confirm current-crop availability in your quotation.</p>

<h2>Kunri, Sindh: Pakistan's Red Chilli Capital</h2>
<p>Kunri is a market town in Sindh's Umerkot District. It is widely known as the chilli capital of Pakistan and hosts one of the largest dried red chilli markets in Asia. Sindh grows the large majority of the country's chilli, and much of it is traded, graded, and dried in Kunri.</p>
<h3>What Makes Kunri Chilli Distinct</h3>
<p>The region is known for local varieties such as the round, deep-red <em>Dandicut</em> and the long-podded <em>Longi</em> types, valued for bright natural color and a balanced, pungent heat that suits curry blends, chilli flakes, sauces, and snack seasonings.</p>
<h3>What Buyers Should Watch</h3>
<p>Much of the crop is traditionally sun-dried in open fields, and this is where most quality risk enters. If pods dry slowly or are stored damp, mold can produce aflatoxins and ochratoxin A. Both are regulated in chilli by the EU and many other markets. Buyers should:</p>
<ul>
  <li>Require mycotoxin results on every chilli COA (see our guide to <a href="/blog/aflatoxin-in-red-chilli-limits-testing-guide">aflatoxin in red chilli: limits and testing</a>).</li>
  <li>Prefer lots dried on raised or covered surfaces.</li>
  <li>Screen ground chilli for illegal Sudan dyes.</li>
</ul>
<p><em>Note: red chilli is not part of TheSevenSpice's standard catalog. Volume inquiries for Kunri chilli can be discussed with our <a href="/contact?type=rfq">export desk</a>.</em></p>

<h2>Kasur, Punjab: Kasuri Methi &amp; Turmeric</h2>
<h3>Kasuri Methi (Dried Fenugreek Leaves)</h3>
<p>Kasur, a district bordering Lahore, gives Kasuri methi its name. Fenugreek (<em>Trigonella foenum-graecum</em>) is sown here in autumn and cut several times through the cool winter months. The leaves have an intense, bittersweet aroma prized in butter chicken, dal makhani, curry pastes, and flatbreads worldwide.</p>
<p>Quality depends on post-harvest handling: leaves should be shade-dried soon after cutting, then screened to remove stalks, yellowed foliage, and field sand. Our <a href="/products/methi-leaves">Kasuri methi leaves</a> are shade-dried and multi-stage cleaned to a maximum of 7.0% moisture and less than 0.5% foreign matter.</p>
<h3>Turmeric</h3>
<p>Central Punjab, including Kasur, is also one of Pakistan's main turmeric-growing areas. Rhizomes of <em>Curcuma longa</em> are planted in spring and lifted after roughly eight to ten months, then boiled, dried, and polished into fingers before milling. Our <a href="/products/turmeric-powder">turmeric powder</a> is slow-milled to 80–100 mesh with 3.0%–4.5% natural curcumin and a maximum of 8.0% moisture.</p>

<h2>Khewra, Punjab: Himalayan Pink Salt</h2>
<p>The Khewra Salt Mine in Jhelum District is among the largest and oldest salt mines in the world, with mining recorded for centuries. It is operated by the state-owned Pakistan Mineral Development Corporation (PMDC). Its rock salt formed from the evaporation of ancient seas and was later folded into the Salt Range.</p>
<h3>Is "Himalayan" Pink Salt Really from the Himalayas?</h3>
<p>"Himalayan pink salt" is a trade name. The salt is mined in the Salt Range of Punjab, a range of hills well south of the Himalayas proper. Buyers should look for origin documentation that names the Salt Range or a specific mine such as Khewra, rather than the trade name alone.</p>
<p>Our <a href="/products/himalayan-pink-salt">Himalayan pink salt</a> is unrefined, food-grade halite from Khewra with 98.5%–99.2% NaCl, supplied in fine (0.2–0.8 mm) and coarse (2.0–5.0 mm) grades in 25/50 kg bags or 1 MT jumbo bags. Because salt is mined rather than harvested, it is the easiest Pakistani product to contract year-round.</p>

<h2>Garlic: Spring Harvest for Dehydrated Powder</h2>
<p>Garlic is grown across Punjab and Khyber Pakhtunkhwa and harvested in spring. For B2B buyers, the key quality points are low moisture to prevent caking, cleaning before milling, and microbiological testing. Our <a href="/products/garlic-powder">garlic powder</a> is milled to 80–100 mesh with a maximum of 6.0% moisture and packed in vacuum-sealed aluminum foil liners.</p>

<h2>Quality Risks by Origin and How to Control Them</h2>
<div class="table-responsive" role="region" aria-label="Origin-specific quality risks and controls" tabindex="0">
  <table>
    <caption>Typical quality risks for each Pakistani origin and the COA checks that address them</caption>
    <thead>
      <tr>
        <th scope="col">Product &amp; Origin</th>
        <th scope="col">Main Risk</th>
        <th scope="col">What to Require on the COA</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Red chilli (Kunri)</strong></td>
        <td>Mold from slow open-field drying; illegal dyes in ground product</td>
        <td>Aflatoxins (B1 and total), ochratoxin A, Sudan dye screening, moisture</td>
      </tr>
      <tr>
        <td><strong>Kasuri methi (Kasur)</strong></td>
        <td>Stalks, sand, yellowed leaves; artificial green coloring</td>
        <td>Foreign matter, acid-insoluble ash, moisture, color and dye checks</td>
      </tr>
      <tr>
        <td><strong>Turmeric (Punjab)</strong></td>
        <td>Synthetic dyes or lead-based colorants; soil contamination</td>
        <td>Curcumin %, lead and heavy metals, Metanil yellow screening, acid-insoluble ash</td>
      </tr>
      <tr>
        <td><strong>Garlic powder</strong></td>
        <td>Caking from moisture pickup; microbial load</td>
        <td>Moisture, Total Plate Count, Yeast &amp; Mold, <em>Salmonella</em> absence</td>
      </tr>
      <tr>
        <td><strong>Pink salt (Khewra)</strong></td>
        <td>Insoluble rock fragments; inconsistent grain size</td>
        <td>NaCl %, water-insoluble matter, particle size distribution, moisture</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For a detailed comparison of quick intake checks and accredited laboratory testing, read our guide on <a href="/blog/how-commercial-kitchens-test-spice-purity">Spice Purity Screening vs. Accredited Lab COA Testing</a>.</p>

<h2>How Sourcing Spices from Pakistan Works: Farm to Port</h2>
<h3>1. Region Selection &amp; Grower Vetting</h3>
<p>The exporter selects growers or mines in the recognized origin region and checks drying, storage, and handling practices before the season begins.</p>
<h3>2. Harvest-Aligned Procurement</h3>
<p>Raw material is bought close to harvest, when quality is highest and freshest crop is available, rather than from long-stored trader stock.</p>
<h3>3. Cleaning, Sorting &amp; Processing</h3>
<p>Lots are de-stoned, machine-cleaned, optically sorted, and metal-detected, then milled or graded to the agreed mesh or crystal size.</p>
<h3>4. Batch Testing &amp; Lot Coding</h3>
<p>Each lot receives a batch code linked to its region and processing date, and is tested against the agreed specification before release.</p>
<h3>5. Export Packing &amp; Dispatch</h3>
<p>Goods are packed in moisture-barrier export packaging and shipped from Karachi Port or Port Qasim. For the full paperwork, Incoterms, and customs process, see our <a href="/blog/importing-spices-from-pakistan">Importing Spices from Pakistan: B2B Buyer's Guide</a>.</p>

<h2>Why Direct Origin Sourcing Benefits B2B Buyers</h2>
<ul>
  <li><strong>Fresher crop:</strong> Shorter time from field to sealed pack helps preserve volatile oils and color.</li>
  <li><strong>Consistent grades:</strong> Buying from known regions and processors reduces lot-to-lot variation in color, heat, and aroma.</li>
  <li><strong>Traceability for audits:</strong> Lot codes linked to region and lab results support HACCP, BRCGS, and customer audits.</li>
  <li><strong>Lower adulteration risk:</strong> Fewer intermediaries means fewer points where product can be mixed, re-dyed, or substituted.</li>
  <li><strong>Fair grower returns:</strong> Direct relationships support long-term supply stability from the same farms each season.</li>
</ul>
<p>Learn more about our farm partnerships, optical Sortex cleaning, and Halal/HACCP standards on our <a href="/about">About &amp; Quality Governance</a> page.</p>

<h2>Frequently Asked Questions</h2>

<h3>Which regions of Pakistan produce the best spices?</h3>
<p>Kunri in Sindh is Pakistan's best-known red chilli region, Kasur in Punjab is the origin of Kasuri methi and an important turmeric area, and the Khewra Salt Mine in Punjab's Salt Range is the leading source of Himalayan pink salt. Garlic is grown across Punjab and Khyber Pakhtunkhwa.</p>

<h3>Is Himalayan pink salt actually from the Himalayas?</h3>
<p>No. "Himalayan pink salt" is a trade name. The salt is mined in the Salt Range of Punjab, Pakistan—most notably at the Khewra Salt Mine—which lies well south of the Himalayas. Its pink color comes from natural trace minerals, mainly iron oxides.</p>

<h3>Why is Kunri famous for red chilli?</h3>
<p>Kunri, in Sindh's Umerkot District, sits in a hot, irrigated chilli-growing belt and hosts one of Asia's largest dried red chilli markets. It is known for varieties such as Dandicut and Longi, valued for deep red color and balanced heat.</p>

<h3>What is Kasuri methi?</h3>
<p>Kasuri methi is dried fenugreek leaf named after Kasur, Punjab, where it has long been grown. Shade-dried Kasuri methi is valued for its strong, bittersweet aroma in curries, gravies, and flatbreads.</p>

<h3>When is the best time to buy spices from Pakistan?</h3>
<p>Contract close to each crop's harvest: red chilli from roughly October to January, Kasuri methi from about December to March, turmeric from about January to March, and garlic in spring. Himalayan pink salt is mined year-round, so it can be ordered at any time.</p>

<h3>How can I verify that spices really come from a specific Pakistani region?</h3>
<p>Ask for lot-level traceability linking the batch code to its harvest region and processing date, a Certificate of Origin from a Pakistani Chamber of Commerce, and a batch COA. For pink salt, ask for documentation naming the mine or Salt Range origin.</p>

<h2>References</h2>
<ol>
  <li>Pakistan Mineral Development Corporation (PMDC) — Khewra Salt Mine (<a href="https://www.pmdc.gov.pk" target="_blank" rel="noopener noreferrer">pmdc.gov.pk</a>)</li>
  <li>Ministry of National Food Security &amp; Research, Pakistan — Agricultural Statistics of Pakistan</li>
  <li>Commission Regulation (EU) 2023/915 — Maximum Levels for Certain Contaminants in Food, including Mycotoxins in Spices</li>
  <li>American Spice Trade Association (ASTA) — Cleanliness Specifications for Spices, Seeds, and Herbs</li>
  <li>Codex Alimentarius Commission (FAO/WHO) — Code of Hygienic Practice for Low-Moisture Foods</li>
</ol>

<h2>Source Directly from Pakistan's Origin Regions</h2>
<p>For B2B buyers sourcing spices from Pakistan, TheSevenSpice supplies origin-traceable <a href="/products/methi-leaves">Kasuri methi leaves</a>, <a href="/products/turmeric-powder">turmeric powder</a>, <a href="/products/garlic-powder">garlic powder</a>, and Khewra <a href="/products/himalayan-pink-salt">Himalayan pink salt</a> with batch COAs, phytosanitary documents, and FOB/CIF quotations from Karachi. Browse the full <a href="/products">Wholesale Product Catalog</a>.</p>
<p><a href="/contact?type=sample"><strong>Request a Pre-Shipment Sample</strong></a> &nbsp;|&nbsp; <a href="/contact?type=rfq"><strong>Request a Bulk Quote (RFQ)</strong></a></p>`;

const aflatoxinChilliHtml = `<p><strong>Aflatoxin in red chilli</strong> is regulated tightly: the EU and UK allow a maximum of <strong>5 µg/kg of aflatoxin B1</strong> and <strong>10 µg/kg of total aflatoxins</strong> (B1 + B2 + G1 + G2) in dried chilli, chilli powder, paprika and turmeric. The US FDA uses a 20 µg/kg action level for total aflatoxins. Because contamination is patchy and cannot be cooked out, buyers protect themselves with three things: a batch Certificate of Analysis from an accredited lab, a proper sampling plan, and a supplier who controls drying and storage at origin.</p>

<p>If you buy chilli or turmeric from Pakistan, India or anywhere in South Asia, this is the single test that decides whether a container clears the port or gets rejected and destroyed. This guide explains the limits in plain terms, how labs actually test for aflatoxin, how to read the numbers on a COA, and the exact questions to put to a supplier before you pay a deposit.</p>

<h2>What Causes Aflatoxin in Red Chilli?</h2>
<p>Aflatoxins are toxic compounds produced by two moulds, <em>Aspergillus flavus</em> and <em>Aspergillus parasiticus</em>. Four types matter in food: <strong>B1, B2, G1 and G2</strong>. B1 is the most toxic and is classified by the International Agency for Research on Cancer (IARC) as a Group 1 human carcinogen, which is why regulators set its limit separately from the total.</p>
<p>Chilli is a near-perfect host. The pods are harvested in a hot climate, often dried on open ground, and stay moist for days if the weather turns. Any of the following lets mould take hold:</p>
<ul>
  <li><strong>Slow drying:</strong> pods that sit above roughly 10–12% moisture for too long.</li>
  <li><strong>Soil contact:</strong> drying directly on earth, where mould spores live.</li>
  <li><strong>Damaged pods:</strong> cracked or broken chillies absorb moisture and give mould an easy way in.</li>
  <li><strong>Damp storage:</strong> jute bags stacked on warehouse floors through humid months.</li>
  <li><strong>Grinding mixed lots:</strong> one mouldy batch ground into clean stock spreads the toxin through the whole lot.</li>
</ul>
<figure>
  <img src="https://qmeasimwncgqfuicmddf.supabase.co/storage/v1/object/public/media/blog/aflatoxin/damaged-vs-healthy-chilli-pods.webp" alt="Healthy dried red chillies next to cracked, mouldy chilli pods that carry aflatoxin risk" width="1200" height="800" loading="lazy" decoding="async" />
  <figcaption>Left: whole, evenly dried pods. Right: cracked, discoloured pods with mould spots, the kind that should be sorted out before grinding.</figcaption>
</figure>
<p>Turmeric faces a similar risk during boiling, drying and storage of the rhizomes, which is why EU law groups it with chilli under the same limit.</p>

<h3>Can Aflatoxin Be Removed by Cooking or Sterilising?</h3>
<p>No. Aflatoxins are heat-stable and survive normal cooking, roasting and steam sterilisation. Steam treatment kills microbes such as <em>Salmonella</em>, but it does not reduce aflatoxin already in the product. The only practical controls are prevention at the farm and drying yard, and removing damaged or discoloured pods before grinding.</p>

<h2>Aflatoxin Limits for Chilli and Spices by Market</h2>
<p>Limits differ by destination, so always design your specification around the strictest market you plan to sell into.</p>
<div class="table-responsive" role="region" aria-label="Aflatoxin limits for chilli and spices by market" tabindex="0">
  <table>
    <caption>Maximum aflatoxin levels for dried chilli and spices (µg/kg = parts per billion)</caption>
    <thead>
      <tr>
        <th scope="col">Market</th>
        <th scope="col">Aflatoxin B1</th>
        <th scope="col">Total Aflatoxins</th>
        <th scope="col">Legal Basis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>European Union</strong></td>
        <td>5 µg/kg</td>
        <td>10 µg/kg</td>
        <td>Regulation (EU) 2023/915 (replaced Regulation (EC) No 1881/2006); applies to <em>Capsicum</em> spp., pepper, nutmeg, ginger and turmeric</td>
      </tr>
      <tr>
        <td><strong>United Kingdom</strong></td>
        <td>5 µg/kg</td>
        <td>10 µg/kg</td>
        <td>Retained Regulation (EC) No 1881/2006, as amended for Great Britain</td>
      </tr>
      <tr>
        <td><strong>United States</strong></td>
        <td>No separate B1 limit</td>
        <td>20 µg/kg (action level)</td>
        <td>FDA Compliance Policy Guide Sec. 555.400</td>
      </tr>
      <tr>
        <td><strong>Japan</strong></td>
        <td>No separate B1 limit</td>
        <td>10 µg/kg</td>
        <td>Food Sanitation Act standard for total aflatoxins in all foods</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For chilli, the EU also limits <strong>ochratoxin A</strong>, another mould toxin, at 20 µg/kg for dried <em>Capsicum</em> products. A good chilli COA reports both aflatoxins and ochratoxin A.</p>
<p><em>Regulations change. Check the current consolidated text on EUR-Lex or your national food authority's website before you fix contract specifications.</em></p>

<h3>Aflatoxin in Red Chilli from Pakistan: Why It Faces Extra Scrutiny</h3>
<p>Pakistani dried chilli has a documented history of aflatoxin problems. Independent studies and press reports have found ground chilli samples well above EU limits, and some European buyers have stopped sourcing from Pakistan altogether. The EU can also place products from specific countries under increased border checks through Implementing Regulation (EU) 2019/1793, so check whether your origin and product are currently listed before you ship.</p>
<p>The picture is changing. Field projects in Kunri, Sindh, now give farmers raised drying sheets, and research bodies are trialling biological controls that crowd out toxin-producing moulds. The practical point for buyers: quality varies widely from lot to lot, so you judge each batch on its own test data, not on the country of origin. For background on the region itself, read our guide <a href="/blog/from-kunri-to-khewra-sourcing-pakistans-finest-spices">From Kunri to Khewra: Sourcing Pakistan's Finest Spices</a>.</p>

<h2>How Chilli Is Tested for Aflatoxin</h2>
<p>Testing has two parts, and most rejections come from getting the first part wrong.</p>

<h3>1. Sampling: The Step Most Buyers Skip</h3>
<p>Aflatoxin is not spread evenly. A few heavily contaminated pods can push an entire lot over the limit while most of the bag tests clean. A single scoop from the top of one bag tells you almost nothing.</p>
<p>The EU sampling rules for mycotoxins (Implementing Regulation (EU) 2023/2782, which replaced Regulation (EC) No 401/2006) require many small incremental samples taken from across the lot, combined into one aggregate sample, then homogenised (ground and mixed) before the lab takes its test portion. Ask your supplier or inspection company to sample the same way, so your result predicts what the destination border lab will find.</p>

<h3>2. Analysis: Screening Tests vs. Confirmatory Lab Methods</h3>
<div class="table-responsive" role="region" aria-label="Aflatoxin test methods compared" tabindex="0">
  <table>
    <caption>Common aflatoxin test methods for spices</caption>
    <thead>
      <tr>
        <th scope="col">Method</th>
        <th scope="col">Type</th>
        <th scope="col">Best Used For</th>
        <th scope="col">Limitations</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Lateral flow strips</strong></td>
        <td>Rapid screen</td>
        <td>Quick checks at the drying yard or warehouse</td>
        <td>Spices can interfere with the strip; not accepted as proof for export</td>
      </tr>
      <tr>
        <td><strong>ELISA kits</strong></td>
        <td>Screening</td>
        <td>Sorting many lots cheaply before sending samples to a lab</td>
        <td>Can give false positives or negatives in coloured matrices like chilli</td>
      </tr>
      <tr>
        <td><strong>HPLC with fluorescence detection</strong> (immunoaffinity column clean-up)</td>
        <td>Confirmatory</td>
        <td>Official control and export COAs; reports B1, B2, G1, G2 separately</td>
        <td>Takes longer and costs more than a screening test</td>
      </tr>
      <tr>
        <td><strong>LC-MS/MS</strong></td>
        <td>Confirmatory, multi-toxin</td>
        <td>Testing aflatoxins and ochratoxin A in a single run</td>
        <td>Needs a well-equipped accredited lab</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For export decisions, only accept results from a laboratory accredited to <strong>ISO/IEC 17025</strong> for the specific aflatoxin method, using HPLC or LC-MS/MS. Treat rapid tests as an early warning, never as your release document.</p>

<h2>How to Read the Aflatoxin Section of a Spice COA</h2>
<p>A chilli or turmeric COA can look like a wall of numbers. Below is an illustrative example of the aflatoxin and quality lines you should expect, with what each one tells you.</p>
<div class="table-responsive" role="region" aria-label="Example chilli powder COA lines explained" tabindex="0">
  <table>
    <caption>Illustrative chilli powder COA lines (example values only)</caption>
    <thead>
      <tr>
        <th scope="col">Parameter</th>
        <th scope="col">Example Result</th>
        <th scope="col">Typical Spec (EU-bound)</th>
        <th scope="col">What to Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Aflatoxin B1</td>
        <td>1.8 µg/kg</td>
        <td>≤ 5 µg/kg</td>
        <td>Below the limit with headroom; also check the lab's limit of quantification (LOQ)</td>
      </tr>
      <tr>
        <td>Total aflatoxins (B1+B2+G1+G2)</td>
        <td>2.6 µg/kg</td>
        <td>≤ 10 µg/kg</td>
        <td>Check that all four were measured, not B1 alone</td>
      </tr>
      <tr>
        <td>Ochratoxin A</td>
        <td>4.1 µg/kg</td>
        <td>≤ 20 µg/kg</td>
        <td>Often missing from chilli COAs; ask for it</td>
      </tr>
      <tr>
        <td>Moisture</td>
        <td>9.5%</td>
        <td>≤ 11%</td>
        <td>High moisture means higher mould risk during shipping</td>
      </tr>
      <tr>
        <td>ASTA colour value</td>
        <td>120</td>
        <td>Per contract</td>
        <td>Colour strength; method usually ASTA 20.1</td>
      </tr>
      <tr>
        <td>Pungency</td>
        <td>25,000 SHU</td>
        <td>Per contract</td>
        <td>Check the method version (see note below)</td>
      </tr>
      <tr>
        <td>Sudan dyes I–IV</td>
        <td>Not detected</td>
        <td>Not detected</td>
        <td>Illegal colourants; should always be tested in ground chilli</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Four things separate a trustworthy COA from a decorative one:</p>
<ol>
  <li><strong>The batch or lot number matches your shipment.</strong> A generic "typical analysis" sheet is not a COA.</li>
  <li><strong>The lab is named and accredited.</strong> Look for an ISO/IEC 17025 accreditation number and check it on the accreditation body's website.</li>
  <li><strong>The method and LOQ are stated.</strong> "Not detected" is meaningless unless you know how low the method can see.</li>
  <li><strong>The result leaves headroom.</strong> A result of 4.8 µg/kg B1 is technically compliant, but sampling variation means a border lab could find more than 5. Many buyers set an internal limit at half the legal maximum.</li>
</ol>
<p><strong>A note on SHU figures:</strong> the American Spice Trade Association (ASTA) has revised its pungency method 21.3. The updated method gives lower SHU values than the 2004 version for the same sample, and the older version is being phased out. If two suppliers quote heat levels, check that both used the same method version before you compare them.</p>

<h2>What to Ask a Supplier Before You Buy</h2>
<p>Send these questions with your enquiry. A serious exporter will answer them without hesitation, and the answers tell you more than any brochure.</p>
<ol>
  <li>Can you share a recent batch COA for aflatoxin B1, total aflatoxins and ochratoxin A from an ISO/IEC 17025-accredited lab?</li>
  <li>Which method does the lab use (HPLC or LC-MS/MS), and what is its LOQ?</li>
  <li>How is the lot sampled before testing, and by whom?</li>
  <li>How is the crop dried: on raised sheets, on concrete or on bare soil? How long does it take to reach safe moisture?</li>
  <li>How do you sort out damaged, discoloured or mouldy pods before grinding?</li>
  <li>How is stock stored before export (pallets, ventilation, humidity control)?</li>
  <li>Will you accept a pre-shipment inspection and independent re-test by a third party of my choice?</li>
  <li>What happens contractually if the destination port rejects the lot?</li>
</ol>
<p>The last question matters more than people expect. Write the specification, the accepted lab and the rejection procedure into the contract, not just the email chain. Our <a href="/blog/importing-spices-from-pakistan">guide to importing spices from Pakistan</a> covers contracts, Incoterms and export documents in more detail.</p>

<h2>How Aflatoxin Is Prevented at Origin</h2>
<p>Testing finds problems; good handling prevents them. These are the controls that make the difference between a compliant lot and a rejected one:</p>
<ul>
  <li><strong>Timely picking</strong> of ripe pods, without leaving them on the plant through rain.</li>
  <li><strong>Raised or covered drying</strong> on mats, sheets or concrete, away from soil, with pods turned regularly.</li>
  <li><strong>Fast drying to safe moisture</strong>, then moisture checks before bagging.</li>
  <li><strong>Hand and optical sorting</strong> to remove broken, spotted and discoloured pods, which carry most of the toxin.</li>
  <li><strong>Clean, dry, ventilated storage</strong> on pallets, in lined bags and away from walls.</li>
  <li><strong>Lot segregation and traceability</strong>, so one bad batch never gets blended into good stock.</li>
  <li><strong>Moisture-barrier export packing</strong> and container desiccants to limit condensation at sea.</li>
</ul>

<h2>Turmeric: The Same Limit, the Same Discipline</h2>
<p>Turmeric is covered by the same EU limits as chilli: 5 µg/kg B1 and 10 µg/kg total aflatoxins. Rhizomes that are boiled and then dried slowly can grow mould before they are milled. Our <a href="/products/turmeric-powder">turmeric powder</a> is milled from cured, dried rhizomes to a maximum of 8.0% moisture, and each export batch ships with a COA. For the wider quality picture, including adulteration checks, see <a href="/blog/how-commercial-kitchens-test-spice-purity">how to verify spice purity with lab COA testing</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>What is the EU aflatoxin limit for chilli powder?</h3>
<p>The EU limit for dried chilli, chilli powder, cayenne and paprika is 5 µg/kg for aflatoxin B1 and 10 µg/kg for total aflatoxins (B1, B2, G1 and G2), under Regulation (EU) 2023/915. The same limits apply to turmeric, ginger, nutmeg and pepper.</p>
<h3>What is the FDA aflatoxin limit for spices?</h3>
<p>The US FDA applies an action level of 20 µg/kg (20 parts per billion) for total aflatoxins in human foods, including spices, under Compliance Policy Guide Sec. 555.400. Unlike the EU, it does not set a separate limit for aflatoxin B1.</p>
<h3>Can aflatoxin be destroyed by cooking or steam sterilisation?</h3>
<p>No. Aflatoxins are heat-stable and survive normal cooking, roasting and steam sterilisation. Steam treatment reduces bacteria but not mycotoxins. The only reliable controls are good drying and storage, and sorting out damaged pods before grinding.</p>
<h3>Is Pakistani red chilli safe to import?</h3>
<p>It can be, but only lot by lot. Pakistani chilli has a history of aflatoxin rejections, so buyers should demand a batch COA from an ISO/IEC 17025-accredited lab, proper sampling and evidence of controlled drying before shipment, and should check whether the EU currently applies extra border checks to the origin.</p>
<h3>Which test is best for aflatoxin in chilli?</h3>
<p>For export and compliance decisions, use HPLC with fluorescence detection and immunoaffinity clean-up, or LC-MS/MS, in an ISO/IEC 17025-accredited laboratory. ELISA kits and lateral flow strips are useful for quick screening but are not accepted as proof of compliance.</p>
<h3>Why do two labs give different aflatoxin results for the same lot?</h3>
<p>Usually because of sampling, not the lab. Aflatoxin sits in a few heavily contaminated pods, so two small samples from one lot can give very different results. Follow an official sampling plan with many incremental samples, homogenise the aggregate sample, and compare results only from labs that use the same method.</p>

<h2>References</h2>
<ol>
  <li>Commission Regulation (EU) 2023/915 on maximum levels for certain contaminants in food — EUR-Lex</li>
  <li>Commission Implementing Regulation (EU) 2023/2782 on sampling and analysis methods for mycotoxins — EUR-Lex</li>
  <li>Commission Implementing Regulation (EU) 2019/1793 on temporary increased official controls on certain imported foods — EUR-Lex</li>
  <li>US FDA Compliance Policy Guide Sec. 555.400: Aflatoxins in Human Food</li>
  <li>European Commission, Food Safety: Aflatoxins contaminant catalogue</li>
  <li>CBI (Netherlands Ministry of Foreign Affairs): Entering the European market for dried chillies</li>
  <li>American Spice Trade Association (ASTA): Analytical Methods Manual, Methods 20.1 and 21.3</li>
  <li>IARC Monographs, Volume 100F: Aflatoxins</li>
</ol>

<h2>Source Tested, Traceable Spices from Pakistan</h2>
<p>TheSevenSpice ships <a href="/products/turmeric-powder">turmeric powder</a>, <a href="/products/garlic-powder">garlic powder</a> and <a href="/products/methi-leaves">Kasuri methi leaves</a> with batch COAs and full export documents from Karachi. Red chilli is not in our standard catalog, but volume chilli enquiries with mycotoxin specifications can be discussed with our export desk. Browse the <a href="/products">Wholesale Product Catalog</a>.</p>
<p><a href="/contact?type=sample"><strong>Request a Pre-Shipment Sample</strong></a> &nbsp;|&nbsp; <a href="/contact?type=rfq"><strong>Request a Bulk Quote (RFQ)</strong></a></p>`;

const postsToUpsert = [
  {
    id: "b_importing_pakistan",
    title: "Importing Spices from Pakistan: A B2B Buyer's Guide",
    slug: "importing-spices-from-pakistan",
    content: importingSpicesHtml,
    featured_image: "https://qmeasimwncgqfuicmddf.supabase.co/storage/v1/object/public/media/blog/1796220219883_pffcfbhru.jpeg",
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
    featured_image: "https://qmeasimwncgqfuicmddf.supabase.co/storage/v1/object/public/media/blog/1796220184227_ia4fcb6rm.jpeg",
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
  },
  {
    id: "b_sourcing_pakistan",
    title: "From Kunri to Khewra: Sourcing Pakistan's Finest Spices",
    slug: "from-kunri-to-khewra-sourcing-pakistans-finest-spices",
    content: kunriToKhewraHtml,
    featured_image: "https://qmeasimwncgqfuicmddf.supabase.co/storage/v1/object/public/media/blog/1796220200483_oqoyoeq4f.jpeg",
    category: "Sourcing & Logistics",
    tags: [
      "sourcing spices from Pakistan",
      "Kunri red chilli",
      "Kasuri methi",
      "Khewra pink salt",
      "Pakistan spice regions"
    ],
    author: "Sourcing Director, TheSevenSpice",
    is_published: true,
    published_at: "2026-12-01T10:00:00.000Z"
  },
  {
    id: "b_aflatoxin_chilli",
    title: "Aflatoxin in Red Chilli: EU & US Limits, Testing and What to Ask Your Supplier",
    slug: "aflatoxin-in-red-chilli-limits-testing-guide",
    content: aflatoxinChilliHtml,
    featured_image: "https://qmeasimwncgqfuicmddf.supabase.co/storage/v1/object/public/media/blog/aflatoxin/aflatoxin-red-chilli-featured.webp",
    category: "Quality & Testing",
    tags: [
      "aflatoxin in red chilli",
      "aflatoxin limit spices",
      "spice COA",
      "Pakistani red chilli",
      "Food Safety"
    ],
    author: "TheSevenSpice Quality Assurance Desk",
    is_published: true,
    published_at: "2026-12-20T10:00:00.000Z"
  }
];

async function run() {
  console.log("Upserting SEO + AEO blog posts to Supabase...");
  for (const post of postsToUpsert) {
    // Never overwrite a featured image or publish date already set in the Admin panel.
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("featured_image, published_at")
      .eq("slug", post.slug)
      .maybeSingle();
    if (existing) {
      if (existing.featured_image) post.featured_image = existing.featured_image;
      if (existing.published_at) post.published_at = existing.published_at;
    }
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
