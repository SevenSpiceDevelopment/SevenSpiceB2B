import { getBlogPosts, getBlogMessages } from "@/lib/db";
import BlogManager from "@/components/admin/BlogManager";

export const revalidate = 0; // Disable cache for admin routes

export default async function AdminBlogPage() {
  const [posts, messages] = await Promise.all([
    getBlogPosts(true),
    getBlogMessages()
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-headline-md-mobile text-primary font-semibold">Blog Article Registry</h3>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Publish industry insights, sourcing guides, crop reports, and company updates. Manage draft status and tags in real time.
        </p>
      </div>

      <BlogManager initialPosts={posts} initialMessages={messages} />
    </div>
  );
}
