const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes a `/public`-relative path with the deploy basePath (GitHub Pages). */
export function assetPath(path: string): string {
  return `${basePath}${path}`;
}
