import path from "node:path";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export const CONTENT_PATHS = {
  blogs: path.join(CONTENT_ROOT, "blogs"),
  projects: path.join(CONTENT_ROOT, "projects"),
  assets: path.join(CONTENT_ROOT, "assets"),
  templates: path.join(CONTENT_ROOT, "templates"),
} as const;