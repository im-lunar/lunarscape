import fs from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import type { Blog, Project } from "./types"
import { CONTENT_PATHS } from "./config"
import { BlogSchema, ProjectSchema } from "./schemas"

//  Convert "My Great Post.md" -> "my-great-post"
function filenameToSlug(filename: string): string {
    return filename
        .replace(/\.(md|mdx)$/, "")
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
}

// Estimate reading time (~200 words per minute)
function calculateReadingTime(text: string): string {
    const words = text.trim().split(/\s+/).length
    const minutes = Math.ceil(words / 200)
    return `${minutes} min read`
}

// ─── BLOGS READER ────────────────────────────────────────────────────────────

export async function getAllBlogs(): Promise<Blog[]> {
    "use cache";

    try {
        const files = await fs.readdir(CONTENT_PATHS.blogs)
        const mdFiles = files.filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))

        const blogs = await Promise.all(
            mdFiles.map(async (filename) => {
                const filePath = path.join(CONTENT_PATHS.blogs, filename)
                const fileContent = await fs.readFile(filePath, "utf-8")
                const { data, content } = matter(fileContent)

                // Validate frontmatter through Zod schema
                const frontmatter = BlogSchema.parse(data)
                return {
                    slug: filenameToSlug(filename),
                    content,
                    readingTime: calculateReadingTime(content),
                    ...frontmatter, // Flattened: title, date, tags, etc.
                }
        })
        )

        // Return published blogs, sorted newest first
        return blogs
            .filter((b) => b.published)
            .sort((a, b) => b.date.getTime() - a.date.getTime())
    } catch (error) {
        console.error("Error reading blogs:", error)
        return []
    }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const all = await getAllBlogs()
  return all.find((b) => b.slug === slug) ?? null
}

// ─── PROJECTS READER ─────────────────────────────────────────────────────────

export async function getAllProjects(): Promise<Project[]> {
  "use cache";
  try {
    const files = await fs.readdir(CONTENT_PATHS.projects)
    const mdFiles = files.filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))

    const projects = await Promise.all(
      mdFiles.map(async (filename) => {
        const filePath = path.join(CONTENT_PATHS.projects, filename)
        const fileContent = await fs.readFile(filePath, "utf-8")
        const { data, content } = matter(fileContent)

        // Validate frontmatter through Zod schema
        const frontmatter = ProjectSchema.parse(data)
        return {
          slug: filenameToSlug(filename),
          content,
          ...frontmatter, // Flattened: title, date, tags, techStack, etc.
        }
      })
    )

    // Return published projects, sorted newest first
    return projects
      .filter((p) => p.published)
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      
  } catch (error) {
    console.error("Error reading projects:", error)
    return []
  }
}
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const all = await getAllProjects()
  return all.find((p) => p.slug === slug) ?? null
}


//  ─── BIO READER ─────────────────────────────────────────────────────────
export interface BioData {
  name: string;
  status: string;
  bio: string;
}

export async function getBio(): Promise<BioData> {
  "use cache";
  try {
    const filePath = path.join(process.cwd(), "content/bio.md");
    const fileContent = await fs.readFile(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    return {
      name: data.name || "Bhushan Singh Tomar",
      status: data.status || "",
      bio: content.trim(),
    };
  } catch (error) {
    return {
      name: "Bhushan Singh Tomar",
      status: "Exploring modern web systems.",
      bio: "Full stack developer building thoughtful software.",
    };
  }
}