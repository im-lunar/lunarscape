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
  cover: z.string().nullish(),
});

export const ProjectSchema = baseSchema.extend({
  techStack: z.array(z.string()).default([]),
  githubUrl: z.url().nullish(),
  liveUrl: z.url().nullish(),
  cover: z.string().nullish(),
});