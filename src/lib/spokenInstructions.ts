export interface SpokenExercise {
  name: string | null | undefined;
  prescribedSets: number | null | undefined;
  prescribedRepetitions: number | null | undefined;
  instructions: string | null | undefined;
}

function count(value: number, one: string, many: string): string {
  return `${value} ${value === 1 ? one : many}`;
}

function sentence(text: string): string {
  const trimmed = text.trim();
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function instructionSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+(?=\S)/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function buildSpokenSegments(exercise: SpokenExercise): string[] {
  const segments: string[] = [];
  const name = exercise.name?.trim();
  if (name) segments.push(sentence(name));
  const sets = exercise.prescribedSets;
  const reps = exercise.prescribedRepetitions;
  if (typeof sets === 'number' && sets > 0 && typeof reps === 'number' && reps > 0) {
    segments.push(`${count(sets, 'set', 'sets')} of ${count(reps, 'repetition', 'repetitions')}.`);
  }
  segments.push(...instructionSentences(exercise.instructions ?? ''));
  return segments;
}

export interface SpeechEngine {
  speak(text: string, callbacks: { onEnd: () => void; onError: () => void }): void;
  cancel(): void;
}

export type SpeechState = 'idle' | 'speaking';

export const SPEECH_RATE = 0.9;
export const SPEECH_LANGUAGE = 'en-US';

export class SpokenGuidanceController {
  private generation = 0;
  private remaining = 0;
  private state: SpeechState = 'idle';
  private readonly engine: SpeechEngine | null;
  private readonly onState: (state: SpeechState) => void;

  constructor(engine: SpeechEngine | null, onState: (state: SpeechState) => void) {
    this.engine = engine;
    this.onState = onState;
  }

  get supported(): boolean {
    return this.engine !== null;
  }

  get current(): SpeechState {
    return this.state;
  }

  speak(segments: string[]): void {
    if (!this.engine) return;
    this.stop();
    if (segments.length === 0) return;
    const generation = ++this.generation;
    this.remaining = segments.length;
    this.setState('speaking');
    for (const text of segments) {
      this.engine.speak(text, {
        onEnd: () => {
          if (generation !== this.generation) return;
          this.remaining -= 1;
          if (this.remaining <= 0) this.setState('idle');
        },
        onError: () => {
          if (generation !== this.generation) return;
          this.stop();
        },
      });
    }
  }

  stop(): void {
    this.generation += 1;
    this.remaining = 0;
    if (this.engine && this.state === 'speaking') this.engine.cancel();
    this.setState('idle');
  }

  private setState(next: SpeechState): void {
    if (next === this.state) return;
    this.state = next;
    this.onState(next);
  }
}
