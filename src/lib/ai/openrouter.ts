const MODEL = "black-forest-labs/flux.2-klein-4b";

export async function generateOpenRouterImage(prompt: string): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...(process.env.NEXT_PUBLIC_APP_URL
        ? { "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL }
        : {}),
      ...(process.env.NEXT_PUBLIC_APP_NAME
        ? { "X-Title": process.env.NEXT_PUBLIC_APP_NAME }
        : {}),
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      modalities: ["image"],
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(`OpenRouter request failed: ${response.status} ${result.error?.message || ""}`);
  }

  const imageUrl = result.choices?.[0]?.message?.images?.[0]?.image_url?.url;

  if (!imageUrl) {
    throw new Error("No image returned from OpenRouter");
  }

  return imageUrl;
}
