/**
 * Production-safe Image URL Helper
 * Guarantees that images and static media are always served with relative production-safe paths (/uploads/<filename>)
 * and never hardcodes localhost, port 3000, or absolute development origins.
 */
export function getImageUrl(pathOrFilename?: string | null): string {
  if (!pathOrFilename) return "";

  // Handle data URLs or remote external URLs (e.g., Unsplash)
  if (
    pathOrFilename.startsWith("http://") ||
    pathOrFilename.startsWith("https://") ||
    pathOrFilename.startsWith("data:")
  ) {
    // Strip localhost or local IP domain if present
    if (pathOrFilename.includes("localhost") || pathOrFilename.includes("127.0.0.1")) {
      try {
        const urlObj = new URL(pathOrFilename);
        return urlObj.pathname; // returns e.g. /uploads/image.png
      } catch {
        return pathOrFilename.replace(/^http:\/\/[^/]+/, "");
      }
    }
    return pathOrFilename;
  }

  const cleanPath = pathOrFilename.trim();

  if (cleanPath.startsWith("/uploads/")) {
    return cleanPath;
  }
  if (cleanPath.startsWith("uploads/")) {
    return `/${cleanPath}`;
  }
  if (cleanPath.startsWith("/public/uploads/")) {
    return cleanPath.replace("/public/uploads/", "/uploads/");
  }
  if (cleanPath.startsWith("public/uploads/")) {
    return cleanPath.replace("public/uploads/", "/uploads/");
  }

  // If it's a bare filename like "poster.png"
  if (!cleanPath.startsWith("/")) {
    return `/uploads/${cleanPath}`;
  }

  return cleanPath;
}
