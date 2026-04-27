import { botEntries, FALLBACK_RESPONSE } from "@/data/chatbotResponses";

export function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  if (!lower) return FALLBACK_RESPONSE;

  for (const entry of botEntries) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response;
    }
  }

  return FALLBACK_RESPONSE;
}
