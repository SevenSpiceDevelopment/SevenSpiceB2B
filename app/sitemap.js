import { getBlogPosts, getProducts } from "@/lib/db";
import { getBlogSeoMeta } from "@/lib/blogSeo";
import { getProductSlug } from "@/lib/productPaths";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thesevenspice.com").replace(/\/+$/, "");

  // Public static pages
  const routes = ["", "/products", "/about", "/contact", "/blog"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === "/blog" || route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/products" || route === "/blog" ? 0.9 : 0.8,
  }));

  // Fetch dynamic blog posts and products with quick safety
  try {
    const [posts, products] = await Promise.all([
      getBlogPosts(),
      getProducts(false),
    ]);

    const blogRoutes = (posts || []).map((post) => {
      const seo = getBlogSeoMeta(post);
      return {
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(
          seo?.updatedAt || post.published_at || post.created_at || Date.now()
        ).toISOString(),
        changeFrequency: "monthly",
        priority: 0.8,
      };
    });

    const productRoutes = (products || []).map((product) => ({
      url: `${baseUrl}/products/${getProductSlug(product)}`,
      lastModified: new Date(product.created_at || Date.now()).toISOString(),
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    return [...routes, ...productRoutes, ...blogRoutes];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return routes;
  }
}
