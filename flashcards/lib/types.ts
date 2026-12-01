export const GRADES = ["again", "hard", "good", "easy"] as const;
export type GradeName = (typeof GRADES)[number];

export type RubricPoint = { id: string; text: string; weight: number };

export type CardRow = {
  id: string;
  deck_id: string;
  position: number;
  question: string;
  rubric: RubricPoint[];
  model_answer: string;
  topic: string;
  source_page: number | null;
  source_quote: string | null;
  status: "draft" | "approved" | "deleted";
};

export type DeckRow = {
  id: string;
  title: string;
  pdf_path: string;
  page_count: number;
  status: "generating" | "ready" | "failed";
  error: string | null;
  created_at: string;
};
