import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { CONTENT_PATHS } from "@/lib/content/config";

const MIME_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

interface RouteProps {
  params: Promise<{ path: string[] }>;
}

export async function GET(request: Request, { params }: RouteProps) {
  const { path: segments } = await params;
  
  // Resolve path inside content/assets/
  const filePath = path.join(CONTENT_PATHS.assets, ...segments);

  // Security check: prevent directory traversal (e.g. ../../)
  if (!filePath.startsWith(CONTENT_PATHS.assets)) {
    notFound();
  }

  try {
    const file = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return new Response(file, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    notFound();
  }
}