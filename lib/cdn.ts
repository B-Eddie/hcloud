/** Hack Club CDN — https://cdn.hackclub.com/docs/api */

export function cdnOrigin(): string {
  const raw = process.env.CDN_BASE_URL?.trim() || "https://cdn.hackclub.com";
  return raw.replace(/\/$/, "");
}

export function cdnApiKey(): string | undefined {
  const k = process.env.CDN_API_KEY?.trim();
  return k || undefined;
}

export async function readCdnErrorMessage(res: Response): Promise<string> {
  const text = await res.text();
  if (!text) return res.statusText;
  try {
    const body = JSON.parse(text) as { error?: string };
    return body.error ?? text;
  } catch {
    return text;
  }
}
