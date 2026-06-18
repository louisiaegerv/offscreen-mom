const BLOCKED_TERMS = ["violence", "weapon", "gun", "knife", "blood", "scary", "horror"];

const SAFE_PHRASES = [
  "no violence",
  "no adult themes",
  "no scary imagery",
];

export function isSafePrompt(prompt: string): boolean {
  const lower = prompt.toLowerCase();
  return !BLOCKED_TERMS.some((term) => {
    if (!lower.includes(term)) return false;
    return !SAFE_PHRASES.some((phrase) => lower.includes(phrase));
  });
}
