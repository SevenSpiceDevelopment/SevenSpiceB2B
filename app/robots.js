export default function robots() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thesevenspice.com").replace(/\/+$/, "");

  const disallowPrivate = ["/admin/", "/api/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowPrivate,
      },
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "ClaudeBot"],
        allow: "/",
        disallow: disallowPrivate,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
