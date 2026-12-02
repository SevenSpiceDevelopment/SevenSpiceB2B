"use client";

import { useState } from "react";
import { submitInquiry } from "@/app/actions";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, PackageCheck } from "lucide-react";
import { t } from "@/lib/translations";

export default function ContactForm({ locale = "en", initialType = "", initialProduct = "" }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [validationError, setValidationError] = useState("");

  const isSampleRequest = initialType === "sample";
  const isRfqRequest = initialType === "rfq";

  const defaultMessage = isSampleRequest
    ? "Requesting a pre-shipment sample and batch COA specification sheet. Target spice(s), destination country, and estimated volume: "
    : isRfqRequest
      ? "Requesting a wholesale quotation (FOB / CIF). Required spice(s), packaging format, volume, and destination port: "
      : "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");
    setResult(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    // Quick validation
    const email = formData.get("email");
    if (email && !email.includes("@")) {
      setValidationError(t("validation_email", locale));
      setLoading(false);
      return;
    }

    // Preserve inquiry type & attribution source inside message without requiring DB schema migration
    const rawMessage = String(formData.get("message") || "").trim();
    const referralSource = String(formData.get("referral_source") || "").trim();
    const metaParts = [];
    if (isSampleRequest) metaParts.push("Inquiry Type: Sample Request");
    else if (isRfqRequest) metaParts.push("Inquiry Type: Bulk RFQ");
    if (referralSource) metaParts.push(`Found via: ${referralSource}`);

    if (metaParts.length > 0) {
      formData.set("message", `${rawMessage}\n\n[${metaParts.join(" | ")}]`);
    }

    const selectedProduct = String(formData.get("product_interest") || "");

    try {
      const res = await submitInquiry(null, formData);
      setResult(res);
      if (res.success) {
        // Privacy-safe GA4 lead tracking (no PII sent)
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", {
            inquiry_type: isSampleRequest ? "sample_request" : isRfqRequest ? "bulk_rfq" : "wholesale_inquiry",
            product_category: selectedProduct,
            referral_channel: referralSource || "unspecified",
          });
        }
        e.target.reset();
      }
    } catch (err) {
      setResult({ success: false, error: t("inquiry_send_error", locale) });
    } finally {
      setLoading(false);
    }
  };

  const getSuccessMessage = (originalMessage) => {
    if (locale === "ur") {
      return "شکریہ! آپ کی انکوائری کامیابی کے ساتھ جمع ہو گئی ہے۔ ہماری ٹیم جلد ہی آپ سے رابطہ کرے گی۔";
    }
    return originalMessage;
  };

  if (result?.success) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-4 animate-fadeIn">
        <CheckCircle2 className="text-secondary w-16 h-16 mb-4 animate-bounce" />
        <h3 className="font-headline-md-mobile text-primary mb-2">{t("form_success_title", locale)}</h3>
        <p className="text-on-surface-variant max-w-md mb-6">
          {getSuccessMessage(result.message)}
        </p>
        <button
          onClick={() => setResult(null)}
          className="border border-primary text-primary px-6 py-2 rounded hover:bg-primary/5 transition-colors font-label-md text-sm"
        >
          {t("form_success_btn", locale)}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative z-10 text-left">
      <div className="border-b border-on-surface/10 pb-4 mb-6">
        {(isSampleRequest || isRfqRequest) && (
          <span className="inline-flex items-center gap-1.5 bg-secondary/15 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded mb-3">
            <PackageCheck size={14} className="text-secondary" />
            {isSampleRequest
              ? locale === "ur"
                ? "پری شپمنٹ سیمپل کی درخواست"
                : "Pre-Shipment Sample Request"
              : locale === "ur"
                ? "بلک کوٹیشن (آر ایف کیو)"
                : "Wholesale Bulk Quotation (RFQ)"}
          </span>
        )}
        <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-primary font-bold">
          {t("form_title", locale)}
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
          {t("form_desc", locale)}
        </p>
      </div>

      {result?.error && (
        <div className="bg-error-container border border-error/20 text-on-error-container p-4 rounded flex items-center gap-3 text-sm animate-fadeIn">
          <AlertCircle className="w-5 h-5 shrink-0 text-error" />
          <span className="font-semibold">{result.error}</span>
        </div>
      )}

      {validationError && (
        <div className="bg-error-container border border-error/20 text-on-error-container p-4 rounded flex items-center gap-3 text-sm animate-fadeIn">
          <AlertCircle className="w-5 h-5 shrink-0 text-error" />
          <span className="font-semibold">{validationError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="name">
            {t("form_label_name", locale)} <span className="text-error">{t("form_required_star", locale)}</span>
          </label>
          <input
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface/35 transition-all duration-200 outline-none disabled:opacity-60"
            id="name"
            name="name"
            autoComplete="name"
            placeholder={t("form_name_placeholder", locale)}
            required
            type="text"
            disabled={loading}
          />
        </div>

        {/* Company */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="company">
            {t("form_label_company", locale)} <span className="text-on-surface-variant/50 text-xs font-normal">{t("form_optional", locale)}</span>
          </label>
          <input
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface/35 transition-all duration-200 outline-none disabled:opacity-60"
            id="company"
            name="company"
            autoComplete="organization"
            placeholder={t("form_company_placeholder", locale)}
            type="text"
            disabled={loading}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="email">
            {t("form_label_email", locale)} <span className="text-error">{t("form_required_star", locale)}</span>
          </label>
          <input
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface/35 transition-all duration-200 outline-none disabled:opacity-60"
            id="email"
            name="email"
            autoComplete="email"
            placeholder="procurement@company.com"
            required
            type="email"
            disabled={loading}
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="phone">
            {t("form_label_phone", locale)} <span className="text-on-surface-variant/50 text-xs font-normal">{t("form_optional", locale)}</span>
          </label>
          <input
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface/35 transition-all duration-200 outline-none disabled:opacity-60"
            id="phone"
            name="phone"
            autoComplete="tel"
            placeholder={t("form_phone_placeholder", locale)}
            type="tel"
            disabled={loading}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Interest */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="interest">
            {t("form_label_interest", locale)} <span className="text-error">{t("form_required_star", locale)}</span>
          </label>
          <select
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface transition-all duration-200 outline-none cursor-pointer disabled:opacity-60"
            id="interest"
            name="product_interest"
            required
            defaultValue={
              initialProduct ||
              (isSampleRequest ? "Multi-Product / Sample / Export Inquiry" : "")
            }
            disabled={loading}
          >
            <option value="" disabled>{t("form_interest_placeholder", locale)}</option>
            <option value="Himalayan Pink Salt">{t("form_interest_opt1", locale)}</option>
            <option value="Methi Leaves (Kasuri Methi)">{t("form_interest_opt2", locale)}</option>
            <option value="Turmeric Powder (Haldi)">{t("form_interest_opt3", locale)}</option>
            <option value="Garlic Powder">{t("form_interest_opt4", locale)}</option>
            <option value="Multi-Product / Sample / Export Inquiry">{t("form_interest_opt5", locale)}</option>
          </select>
        </div>

        {/* How did you find us? (Roadmap Attribution Field) */}
        <div className="flex flex-col">
          <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="referral_source">
            {locale === "ur" ? "آپ نے ہمیں کیسے تلاش کیا؟" : "How did you find us?"}{" "}
            <span className="text-on-surface-variant/50 text-xs font-normal">{t("form_optional", locale)}</span>
          </label>
          <select
            className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface transition-all duration-200 outline-none cursor-pointer disabled:opacity-60"
            id="referral_source"
            name="referral_source"
            defaultValue=""
            disabled={loading}
          >
            <option value="">{locale === "ur" ? "ذریعہ منتخب کریں..." : "Select channel..."}</option>
            <option value="Google / Bing Search">Google / Bing Search</option>
            <option value="AI Search (ChatGPT / Perplexity / Gemini)">AI Search (ChatGPT / Perplexity / Gemini)</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="B2B Marketplace / Trade Directory">B2B Marketplace / Trade Directory</option>
            <option value="Referral / Direct">Referral / Direct</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col">
        <label className="font-label-md text-label-md text-on-surface font-semibold mb-2" htmlFor="message">
          {t("form_label_message", locale)} <span className="text-error">{t("form_required_star", locale)}</span>
        </label>
        <textarea
          key={initialType || "default"}
          className="w-full bg-surface border border-on-surface/15 hover:border-on-surface/30 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface/35 transition-all duration-200 outline-none resize-y min-h-[120px] disabled:opacity-60"
          id="message"
          name="message"
          defaultValue={defaultMessage}
          placeholder={t("form_message_placeholder", locale)}
          rows={4}
          required
          disabled={loading}
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          className="w-full md:w-auto bg-secondary-container text-on-secondary-container font-label-md text-label-md px-8 py-4 rounded hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2 disabled:bg-secondary-container/60 disabled:cursor-not-allowed shadow-sm hover:shadow active:scale-[0.99]"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              {t("form_submitting", locale)}
              <Loader2 className="animate-spin w-4 h-4" />
            </>
          ) : (
            <>
              {isSampleRequest && locale !== "ur"
                ? "Submit Sample Request"
                : isRfqRequest && locale !== "ur"
                  ? "Submit Bulk RFQ"
                  : t("form_submit", locale)}
              <ArrowRight size={16} className={locale === "ur" ? "rotate-180" : ""} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
