export const GRADES = ["again", "hard", "good", "easy"] as const;
export type GradeName = (typeof GRADES)[number];

export type RubricPoint = { id: string; text: string; weight: number };

// open = written answer, tf = true/false, mcq = one correct option, multi = select all that apply, cloze = fill in the blank.
export const KINDS = ["open", "tf", "mcq", "multi", "cloze"] as const;
export type CardKind = (typeof KINDS)[number];
export const KIND_LABEL: Record<CardKind, string> = {
  open: "Written answer",
  tf: "True or false",
  mcq: "Multiple choice",
  multi: "Select all that apply",
  cloze: "Fill in the blank",
};
export type QuestionMix = Record<CardKind, number>;
export const DEFAULT_MIX: QuestionMix = { open: 50, mcq: 25, tf: 15, multi: 10, cloze: 0 };

export type CardRow = {
  id: string;
  deck_id: string;
  position: number;
  kind: CardKind;
  question: string;
  rubric: RubricPoint[];
  model_answer: string;
  options: string[];
  correct: number[];
  accepted_answers: string[];
  explanation: string | null;
  topic: string;
  source_page: number | null;
  source_quote: string | null;
  status: "draft" | "approved" | "deleted";
};

export type DeckRow = {
  id: string;
  title: string;
  pdf_path: string; // the chapter file in storage: a PDF, or a .txt for text sources
  page_count: number; // PDF pages, or text parts (lib/parts.ts)
  source_type: "pdf" | "text";
  status: "generating" | "ready" | "failed";
  error: string | null;
  created_at: string;
};
