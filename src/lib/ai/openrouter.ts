import { OpenRouter } from "@openrouter/sdk";

const MODEL = "black-forest-labs/flux.2-klein-4b";

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(",");
  if (!header || !base64) {
    throw new Error("Invalid image data URL from OpenRouter");
  }
  const type = header.replace("data:", "").replace(/;base64$/, "") || "image/png";
  const buffer = Buffer.from(base64, "base64");
  return new Blob([buffer], { type });
}

export async function generateOpenRouterImage(prompt: string): Promise<Blob> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  const openrouter = new OpenRouter({
    apiKey,
    httpReferer: process.env.NEXT_PUBLIC_APP_URL,
    appTitle: "Offscreen Mom",
  });

  const result = await openrouter.chat.send({
    chatRequest: {
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      modalities: ["image"],
    },
  });

  const message = result.choices?.[0]?.message;
  const image = message?.images?.[0];
  const imageUrl = image?.imageUrl?.url;

  if (!imageUrl) {
    throw new Error("No image returned from OpenRouter");
  }

  if (imageUrl.startsWith("data:")) {
    return dataUrlToBlob(imageUrl);
  }

  const response = await fetch(imageUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`OpenRouter image fetch failed: ${response.status}`);
  }
  return response.blob();
}
