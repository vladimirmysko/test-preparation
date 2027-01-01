import { useSyncExternalStore } from "react";

export type Progress = {
  answers: Record<number, string>;
  currentIndex: number;
  // Number of correct answers, set once the test is finished.
  score?: number;
};

const keyPrefix = "progress:";
const emptyProgress: Progress = { answers: {}, currentIndex: 0 };

// Holds the serialized progress, so the test still works when the browser
// blocks storage.
const cache = new Map<string, string | null>();
const listeners = new Set<() => void>();

function read(testId: string) {
  if (!cache.has(testId)) {
    let value: string | null = null;
    try {
      value = localStorage.getItem(keyPrefix + testId);
    } catch {}
    cache.set(testId, value);
  }
  return cache.get(testId) ?? null;
}

// Starts over when the stored value is damaged or has an unknown format.
function parse(value: string | null): Progress {
  if (!value) return emptyProgress;

  try {
    const progress = JSON.parse(value);
    return progress?.answers
      ? { ...emptyProgress, ...progress }
      : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

function subscribe(listener: () => void) {
  // Another tab changed the progress.
  function handleStorage() {
    cache.clear();
    listener();
  }

  listeners.add(listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
    // Changes from other tabs go unnoticed until the next subscription.
    cache.clear();
  };
}

export function saveProgress(testId: string, progress: Progress) {
  const value = JSON.stringify(progress);
  cache.set(testId, value);
  try {
    localStorage.setItem(keyPrefix + testId, value);
  } catch {}
  listeners.forEach((listener) => listener());
}

const subscribeToNothing = () => () => {};

// False while the page still shows what the server rendered, which never
// includes saved progress.
export function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

export function useProgress(testId: string): Progress {
  const value = useSyncExternalStore(
    subscribe,
    () => read(testId),
    () => null,
  );

  return parse(value);
}
