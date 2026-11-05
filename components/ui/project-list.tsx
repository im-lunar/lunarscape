import { Project } from "@/lib/content/types"
import Link from "next/link";

interface ProjectListProps {
    projects: Project[];
}

export default function ProjectList({ projects }: ProjectListProps) {

    if (projects.length === 0) {
        return (
            <p className="text-xs font-mono text-muted-foreground py-4">
                No Projects found
            </p>
        )
    }

    return (
        <div className="">
            {projects.map((project) => (
                <div
                    key={project.slug}
                    className="py-4 flex flex-col gap-2 transition-colors"
                >
                    <div className="flex items-baseline justify-between gap-4">
                        <a
                            href={project.liveUrl || project.githubUrl || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-base font-semibold text-foreground hover:text-mauve transition-colors inline-flex items-center gap-1"
                        >
                            {project.title}
                        </a>

                        <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                            {project.githubUrl && (
                                <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground transition-colors"
                                >
                                github↗
                                </a>
                            )}
                            {project.liveUrl && (
                                <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground transition-colors"
                                >
                                live↗
                                </a>
                            )}
                        </div>
                    </div>

                    <p className="text-sm font-mono text-muted-foreground line-clamp-2">
                        {project.description}
                    </p>

                    {project.techStack && project.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                            <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-subtext"
                            >
                            {tech}
                            </span>
                        ))}
                        </div>
                    )}

                </div>
            ))}
        </div>
    )
}