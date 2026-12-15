'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { ZodType } from 'zod';

const LOCAL_EVENT = 'voicemath:storage';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage disabled (private mode, blocked cookies, …)
  }
}

function parse<T>(raw: string | null, schema: ZodType<T>, fallback: T): T {
  if (raw === null) return fallback;
  try {
    const result = schema.safeParse(JSON.parse(raw));
    return result.success ? result.data : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Validated, SSR-safe localStorage state. Anything read from storage is checked
 * against `schema`, so tampered or corrupted values fall back to `fallback`, and
 * invalid values are never written. Pass a stable (module-level) `fallback`.
 */
export function useLocalStorage<T>(key: string, schema: ZodType<T>, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );

  const value = useMemo(() => parse(raw, schema, fallback), [raw, schema, fallback]);

  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      const current = parse(readRaw(key), schema, fallback);
      const candidate = next instanceof Function ? next(current) : next;
      const result = schema.safeParse(candidate);
      if (!result.success) return false;
      try {
        window.localStorage.setItem(key, JSON.stringify(result.data));
        window.dispatchEvent(new Event(LOCAL_EVENT));
        return true;
      } catch {
        return false;
      }
    },
    [key, schema, fallback],
  );

  return [value, setValue] as const;
}
