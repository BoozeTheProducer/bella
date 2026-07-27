const ALLOWED_HOSTS = [
  "abcnews.com",
  "abcnews.go.com",
  "goodmorningamerica.com",
  "www.goodmorningamerica.com",
  "abc7.com",
  "ouramerica.abc7.com",
  "www-cdn.abcnews.com",
] as const;

const STREAM_PATTERN =
  /https:\/\/cmp-abc(?:news|otv)\.media\.dssott\.com[^"'\s]+\.m3u8/g;

export function isAllowedFootageUrl(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    return ALLOWED_HOSTS.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    );
  } catch {
    return false;
  }
}

export function extractStreamUrls(html: string): string[] {
  const matches = html.match(STREAM_PATTERN) ?? [];
  return [...new Set(matches)];
}

export function selectBestStream(urls: string[]): string | null {
  if (urls.length === 0) return null;

  const cmaf = urls.find((url) => url.includes("/cmaf/"));
  if (cmaf) return cmaf;

  const hls = urls.find((url) => url.includes("/hls/"));
  if (hls) return hls;

  return urls[0];
}
