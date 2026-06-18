export async function generatePollinationsImage(prompt: string): Promise<Blob> {
  const url = `${process.env.POLLINATIONS_API_URL || "https://image.pollinations.ai/prompt/"}${encodeURIComponent(prompt)}?nologo=true`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Pollinations request failed: ${res.status}`);
  return res.blob();
}
