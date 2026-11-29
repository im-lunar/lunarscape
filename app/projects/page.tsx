import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/content/reader";

export const metadata = {
  title: "Projects",
  description: "A collection of things I've built.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <main className="max-w-4xl px-0 py-10 md:py-20 font-mono">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Projects
        </h1>
        <p className="mt-4 text-muted-foreground">
          Things I've built, experimented with, and learned from.
        </p>
      </header>

      {/* Vertical list of horizontal project cards */}
      <section className="flex flex-col gap-6">
        {projects.length === 0 ? (
          <p className="text-muted-foreground">No projects published yet.</p>
        ) : (
          projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col md:flex-row items-start gap-6 rounded-xl border border-border p-5 transition-colors hover:bg-muted/40"
            >
              {/* ─── 1. Cover Image (Left Side) ─── */}
              <div className="relative w-full md:w-56 h-36 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                {project.cover ? (
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 224px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  /* Fallback if a note has no cover */
                  <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                    ~/preview
                  </div>
                )}
              </div>

              {/* ─── 2. Details Beside Image (Right Side) ─── */}
              <div className="flex-1 flex flex-col justify-between w-full h-full gap-3">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <a
                      href={project.liveUrl || project.githubUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/title inline-flex items-center gap-1.5"
                    >
                      <h2 className="text-xl font-semibold text-foreground group-hover/title:text-mauve transition-colors">
                        {project.title}
                      </h2>
                    </a>

                    {/* External Links */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors underline underline-offset-4"
                        >
                          github↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors underline underline-offset-4"
                        >
                          live↗
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                {project.techStack && project.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}