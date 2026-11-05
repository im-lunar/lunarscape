import { Blog } from "@/lib/content/types"
import Link from "next/link";

interface BlogListProps {
    blogs: Blog[];
}

export default function BlogList({ blogs }: BlogListProps) {

    if (blogs.length === 0) {
        return (
        <p className="text-xs font-mono text-muted-foreground py-4">
            No articles published yet.
        </p>
        );
    }

    return (
        <div>
            {blogs.map((blog) => (
                <Link
                    key={blog.slug}
                    href={`/blogs/${blog.slug}`}
                    className="py-3 flex items-baseline justify-between gap-4 group transition-colors"
                >

                {/* Title + Reading Time */}
                <div className="flex flex-col gap-1">
                    <span className="font-mono text-base text-foreground group-hover:text-mauve transition-colors">
                        {blog.title}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">
                        {blog.readingTime}
                    </span>
                </div>
                {/* Date formatted as "Nov 4" */}
                <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                    }).format(new Date(blog.date))}
                </span>
                </Link>
            ))}
        </div>
    )
}