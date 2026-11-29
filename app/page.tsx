import AnimatedBio from "@/components/ui/animated-bio";
import BlogList from "@/components/ui/blog-list";
import ProjectList from "@/components/ui/project-list";
import { getAllBlogs, getAllProjects, getBio } from "@/lib/content/reader";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {

  const blogs = await getAllBlogs();
  const featuredBlogs = blogs.slice(0, 5);
  const projects = await getAllProjects();
  const featuredProjects = projects.slice(0, 3);
  const bioData = await getBio();

  return (
    <div className="max-w-3xl px-0 py-10 flex flex-col">
      {/* ─── Bio Section ────────────────────────────── */}
      <section>
        <h1 className="text-xl md:text-2xl font-bold font-mono text-foreground mb-2" style={{ color: "var(--cat-green)" }}>
          {bioData.name}
        </h1>
        <AnimatedBio bio={bioData.bio} status={bioData.status} />
      </section>

      {/* ─── Projects Section ───────────────────────────────  */}
       <section className="flex flex-col gap-4 mt-6">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-mono font-semibold tracking-normal text-foreground" style={{ color: "var(--cat-green)" }}>
            Projects
          </h2>
          <Link
            href="/projects"
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            all projects→
          </Link>
        </div>
        <ProjectList projects={projects} />
      </section>

      {/* ─── Blogs Section ───────────────────────────────  */}
      <section className="flex flex-col gap-4 mt-10">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-mono font-semibold tracking-normal text-foreground" style={{ color: "var(--cat-green)" }} >
            Writing
          </h2>
          <Link
            href="/blogs"
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            all blogs→
          </Link>
        </div>
        <BlogList blogs={blogs} />
      </section>

    </div>
  );
}
