export const basePath = process.env.NODE_ENV === "production" ? "/MyWebsite" : "";

export function withBasePath(url: string): string {
  if (!basePath || !url.startsWith("/") || url.startsWith("//")) return url;

  const [pathname] = url.split(/[?#]/, 1);
  if (pathname === basePath || pathname.startsWith(`${basePath}/`)) return url;
  return basePath + url;
}
