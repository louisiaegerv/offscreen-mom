const BLOCKED_TERMS = ["violence", "weapon", "gun", "knife", "blood", "scary", "horror"];

export function isSafePrompt(prompt: string): boolean {
  const lower = prompt.toLowerCase();
  return !BLOCKED_TERMS.some((term) => lower.includes(term));
}
