import Link from "next/link";
import { getAllBlogs } from "@/lib/content/reader";

export const metadata = {
  title: "Blogs",
  description: "Thoughts, ideas, and things I've learned.",
};

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  return (
    <main className="max-w-4xl px-0 py-10 md:py-20">
      <header className="mb-12 font-mono">

        <h1 className="text-3xl font-bold tracking-tight">
          Blogs
        </h1>

        <p className="mt-4 text-muted-foreground">
          Thoughts, ideas, experiments, and things I've learned.
        </p>
      </header>

      <section className="space-y-8 font-mono">
        {blogs.length === 0 ? (
          <p className="text-muted-foreground">
            No blogs published yet.
          </p>
        ) : (
          blogs.map((blog) => (
            <article
              key={blog.slug}
              className="border-b pb-8"
            >
              <Link
                href={`/blogs/${blog.slug}`}
                className="group"
              >
                <h2 className="text-xl font-semibold group-hover:underline">
                  {blog.title}
                </h2>
              </Link>

              <p className="mt-2 text-md text-muted-foreground">
                {blog.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <time dateTime={blog.date.toISOString()}>
                  {blog.date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>

                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
