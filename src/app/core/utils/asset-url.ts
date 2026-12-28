/** Resolve files in /public against the app base href (GitHub Pages lives under /repo/). */
export function publicAssetUrl(path: string): string {
  const value = path.trim();
  if (!value || value.startsWith('data:') || /^https?:\/\//i.test(value)) {
    return value;
  }
  const file = value.replace(/^\/+/, '');
  return new URL(file, document.baseURI).href;
}
