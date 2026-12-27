// নতুন ভার্সন অপেক্ষায় আছে কিনা — register.ts লেখে, UpdatePrompt পড়ে।
let apply: (() => void) | null = null;
const listeners = new Set<() => void>();

export function setPendingUpdate(fn: () => void): void {
  apply = fn;
  listeners.forEach((l) => l());
}

export function getPendingUpdate(): (() => void) | null {
  return apply;
}

export function subscribeUpdate(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
