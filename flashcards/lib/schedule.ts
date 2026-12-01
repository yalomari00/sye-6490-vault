import { createEmptyCard, fsrs, Rating, type Card } from "ts-fsrs";
import type { GradeName } from "./types";

export type StoredState = Omit<Card, "due" | "last_review"> & { due: string; last_review?: string };

const scheduler = fsrs();
const RATING = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy } as const;

function fromStored(s: StoredState): Card {
  return { ...s, due: new Date(s.due), last_review: s.last_review ? new Date(s.last_review) : undefined };
}

function toStored(c: Card): StoredState {
  return { ...c, due: c.due.toISOString(), last_review: c.last_review?.toISOString() };
}

export function nextState(prev: StoredState | null, grade: GradeName, at: Date): StoredState {
  const card = prev ? fromStored(prev) : createEmptyCard(at);
  return toStored(scheduler.next(card, at, RATING[grade]).card);
}
