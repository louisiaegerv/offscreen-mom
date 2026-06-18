export function appendAffiliateTag(url: string, tag = "offscreenmom-20") {
  if (!url) return url;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("tag", tag);
    return parsed.toString();
  } catch {
    return url;
  }
}
