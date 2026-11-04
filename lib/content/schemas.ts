import { z } from "zod";

const baseSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(false),
});

export const BlogSchema = baseSchema.extend({
  author: z.string().default("Bhushan Singh"),
  cover: z.string().optional(),
});

export const ProjectSchema = baseSchema.extend({
  techStack: z.array(z.string()).default([]),
  githubUrl: z.url().optional(),
  liveUrl: z.url().optional(),
  cover: z.string().optional(),
});