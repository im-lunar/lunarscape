import type { z } from "zod";
import type {
  BlogSchema,
  ProjectSchema,
} from "./schemas";

export type BlogFrontmatter = z.infer<typeof BlogSchema>;
export type ProjectFrontmatter = z.infer<typeof ProjectSchema>;

export type Blog = BlogFrontmatter & {
  slug: string;
  content: string;
  readingTime: string;
};

export type Project = ProjectFrontmatter & {
  slug: string;
  content: string;
};

export type ContentType = "blog" | "project";