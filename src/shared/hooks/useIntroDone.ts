"use client";

import { useSyncExternalStore } from "react";

// Tiny shared flag so the hero can wait for the opening logo screen to finish.
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** False until the opening JR screen has started lifting away. */
export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => done, () => false);
}
