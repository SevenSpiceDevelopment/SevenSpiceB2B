"use client";

import { useState } from "react";
import { submitBlogMessage } from "@/app/actions";
import { Send, CheckCircle2, AlertCircle, Loader2, MessageSquare } from "lucide-react";

export default function BlogMessageForm({ blogSlug, blogTitle }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");
    setResult(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "").trim();

    if (!email.includes("@")) {
      setValidationError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      const res = await submitBlogMessage(null, formData);
      setResult(res);
      if (res.success) {
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "blog_message_sent", {
            blog_slug: blogSlug,
          });
        }
        e.target.reset();
      }
    } catch (err) {
      setResult({ success: false, error: "An unexpected error occurred. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="article-message"
      className="mt-8 bg-surface-container-low border border-on-surface/10 rounded-lg p-6 md:p-8"
      aria-labelledby="blog-message-heading"
    >
      <div className="flex items-start gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <MessageSquare size={20} />
        </div>
        <div>
          <h2 id="blog-message-heading" className="font-title-lg text-title-lg text-primary font-bold">
            Have a Question About This Guide?
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
            Send a direct message to our export &amp; QA desk regarding specifications, documentation, or sourcing.
          </p>
        </div>
      </div>

      {result?.success ? (
        <div className="bg-surface border border-secondary/30 rounded-lg p-6 text-center animate-fadeIn">
          <CheckCircle2 className="text-secondary w-10 h-10 mx-auto mb-3" />
          <p className="text-sm font-semibold text-primary mb-1">Message Sent</p>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto mb-4">
            {result.message}
          </p>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="border border-primary text-primary px-4 py-2 rounded text-xs font-label-md hover:bg-primary/5 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="blog_slug" value={blogSlug} />
          <input type="hidden" name="blog_title" value={blogTitle} />

          {result?.error && (
            <div className="bg-error-container border border-error/20 text-on-error-container p-3 rounded flex items-center gap-2 text-xs font-semibold">
              <AlertCircle size={16} className="text-error shrink-0" />
              <span>{result.error}</span>
            </div>
          )}

          {validationError && (
            <div className="bg-error-container border border-error/20 text-on-error-container p-3 rounded flex items-center gap-2 text-xs font-semibold">
              <AlertCircle size={16} className="text-error shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="bm-name" className="font-label-md text-xs text-on-surface font-semibold mb-1.5">
                Your Name <span className="text-error">*</span>
              </label>
              <input
                id="bm-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={loading}
                placeholder="e.g. Tariq Khan"
                className="w-full bg-surface border border-on-surface/15 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-3.5 py-2.5 text-sm text-on-surface outline-none transition-all disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="bm-company" className="font-label-md text-xs text-on-surface font-semibold mb-1.5">
                Company <span className="text-on-surface-variant/60 font-normal">(Optional)</span>
              </label>
              <input
                id="bm-company"
                name="company"
                type="text"
                autoComplete="organization"
                disabled={loading}
                placeholder="e.g. Acme Foods Ltd."
                className="w-full bg-surface border border-on-surface/15 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-3.5 py-2.5 text-sm text-on-surface outline-none transition-all disabled:opacity-60"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="bm-email" className="font-label-md text-xs text-on-surface font-semibold mb-1.5">
              Email Address <span className="text-error">*</span>
            </label>
            <input
              id="bm-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={loading}
              placeholder="procurement@company.com"
              className="w-full bg-surface border border-on-surface/15 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-3.5 py-2.5 text-sm text-on-surface outline-none transition-all disabled:opacity-60"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="bm-message" className="font-label-md text-xs text-on-surface font-semibold mb-1.5">
              Your Message or Question <span className="text-error">*</span>
            </label>
            <textarea
              id="bm-message"
              name="message"
              rows={3}
              required
              disabled={loading}
              placeholder="Ask about COA parameters, MOQ, packaging, or shipping..."
              className="w-full bg-surface border border-on-surface/15 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 rounded px-3.5 py-2.5 text-sm text-on-surface outline-none resize-y transition-all disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary/90 text-on-primary font-label-md text-xs px-6 py-3 rounded transition-all inline-flex items-center gap-2 disabled:opacity-60 shadow-xs"
          >
            {loading ? (
              <>
                Sending...
                <Loader2 size={14} className="animate-spin" />
              </>
            ) : (
              <>
                Send Message
                <Send size={14} />
              </>
            )}
          </button>
        </form>
      )}
    </section>
  );
}
