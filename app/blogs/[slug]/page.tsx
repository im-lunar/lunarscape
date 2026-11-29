import { markdownToHtml } from "@/lib/content/markdown";
import { getAllBlogs, getBlogBySlug } from "@/lib/content/reader"
import Link from "next/link";
import { notFound } from "next/navigation";
export const instant = false;

interface BlogPostPageProps {
    params : Promise<{ slug: string }>
}

// 1. Tell Next.js all slugs to pre-render at build time (SSG)
export async function generateStaticParams() {
    const blogs = await getAllBlogs();
    return blogs.map((blog) => ({
        slug: blog.slug
    }));
}

// 2. Generate dynamic SEO metadata per blog post
export async function generateMetadata({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
        return {
            title: "Blog Not Found"
        }
    }

    return {
        title: `${blog.title}`,
        description: blog.description,
    }
}

// 3. The Page Component
export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
        notFound();
    }

    // Convert raw Obsidian markdown into HTML through your unified pipeline
    const htmlContent = await markdownToHtml(blog.content);

    return (
        <main className="max-w-3xl px-0 py-10 md:py-20 font-mono">
            <Link
                href="/blogs"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
                ← all blogs
            </Link>

            <header className="mb-10 pb-8 border-b border-border/60">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4">
                    {blog.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <time dateTime={blog.date.toISOString()}>
                        {blog.date.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        })}
                    </time>
                    <span>•</span>
                    <span>{blog.readingTime}</span>
                    <span>•</span>
                    <div className="flex gap-2">
                        {blog.tags.map((tag) => (
                        <span key={tag} className="text-mauve">
                            #{tag}
                        </span>
                        ))}
                    </div>
                </div>
            </header>

            <article
                className="markdown-content leading-7 text-sm text-foreground/90 space-y-4"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
        </main>
    )
}