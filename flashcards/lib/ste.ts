// ASD-STE100 (Simplified Technical English) rules for every text Claude writes for the learner.
export const STE_RULES = `Write all text for the learner in ASD-STE100 Simplified Technical English:
- Use simple, common English words. Give each word one meaning only.
- Keep each sentence short: 20 words or fewer for an instruction, 25 words or fewer for a description.
- Write one instruction or one idea in each sentence.
- Use the active voice. Use the simple present, simple past or simple future tense.
- Write instructions as commands, for example "Name the four steps."
- Do not use the -ing form of a verb, except in a technical name.
- Keep the articles (a, an, the) and the small words. Do not use a short "note" style.
- Use the technical names from the source exactly. Do not use slang, idioms or jokes.
- Use a list when there are steps or several items.`;

export const MAX_STE_WORDS = 25;

// Sentences longer than the STE limit, so a writer can be asked to shorten them.
export function longSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length > MAX_STE_WORDS);
}
