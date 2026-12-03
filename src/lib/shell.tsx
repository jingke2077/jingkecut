// Minimal standalone timing stub so primitives.tsx works out of the box in open-source demos.
export const FPS = 30;
export type Cue = { i: number; start: number; end: number; text: string };
export type PageT = { stableId: string; globalStartFrame: number; frames: number; cues: Cue[] };
export const PAGES: PageT[] = [
  { stableId: 'DEMO', globalStartFrame: 0, frames: 90, cues: [] },
];
export const page = (id: string): PageT =>
  PAGES.find((p) => p.stableId === id) ?? { stableId: id, globalStartFrame: 0, frames: 90, cues: [] };
