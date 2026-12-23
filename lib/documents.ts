import { readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public", "documents");

/**
 * Link and size of a PDF in public/documents. A wrong name stops the build, so
 * nobody finds a dead link on the site. Call it at module scope, like lib/projects.ts.
 */
export function pdf(file: string) {
  if (!readdirSync(root).includes(file)) {
    throw new Error(
      `content/resume.ts: can't find public/documents/${file}. Check the file name, capital letters included.`,
    );
  }
  const size = Math.round(statSync(path.join(root, file)).size / 1024);
  return { href: `/documents/${encodeURIComponent(file)}`, note: `PDF, ${size} KB` };
}
