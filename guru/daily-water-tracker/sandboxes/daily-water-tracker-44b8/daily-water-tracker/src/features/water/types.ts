export const DAILY_GOAL = 2000;
export const HISTORY_LIMIT = 30;

export type Entry = { id: string; day: string; amount: number };
export type DayTotal = { day: string; amount: number };
export type Overview = { entries: Entry[]; totals: DayTotal[] };
