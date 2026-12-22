import fs from "node:fs";
import path from "node:path";

/**
 * Whether a file actually exists under public/ at the given served path.
 *
 * Server-only: it reads the filesystem, so it must never be imported into a
 * component marked "use client". Keep it out of lib/utils.ts for that reason,
 * since client components import from there.
 *
 * The check runs during the build, not in the browser. For a static export
 * that is exactly right — the exported HTML ends up containing either the
 * <img> or the text fallback, with no client-side probing and no flash of
 * the wrong one.
 *
 * This lets the logo marquees degrade on their own: a brand whose logo file
 * has been dropped into public/images renders as a logo, and one whose file
 * is still missing keeps rendering as styled text. Adding artwork needs no
 * code change — only a rebuild.
 */
export function hasPublicAsset(servedPath: string): boolean {
  if (!servedPath) return false;

  // Normalise "/images/x.png" to "images/x.png" before joining, otherwise
  // path.join treats the leading slash as an absolute path on POSIX.
  const relative = servedPath.replace(/^\/+/, "");

  try {
    return fs.statSync(path.join(process.cwd(), "public", relative)).isFile();
  } catch {
    // statSync throws when the path is absent, which is the common case here.
    return false;
  }
}
