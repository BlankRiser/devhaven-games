const storageKey = "devhaven:recent-games";
const maxRecentGames = 4;
const changeEventName = "devhaven:recent-games-change";
const emptySlugs: readonly string[] = [];

export interface RecentGameEntry {
  readonly playedAt: number;
  readonly slug: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isRecentGameEntry = (value: unknown): value is RecentGameEntry => {
  return (
    isRecord(value) &&
    typeof value.slug === "string" &&
    typeof value.playedAt === "number" &&
    Number.isFinite(value.playedAt)
  );
};

const snapshotCache: {
  isInitialized: boolean;
  raw: string | null;
  slugs: readonly string[];
} = {
  isInitialized: false,
  raw: null,
  slugs: emptySlugs,
};

const safeJsonParse = (raw: string): unknown => {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const parseEntries = (raw: string): RecentGameEntry[] => {
  const parsed = safeJsonParse(raw);
  return Array.isArray(parsed)
    ? parsed.filter(isRecentGameEntry).slice(0, maxRecentGames)
    : [];
};

const readRawStorage = (): string | null => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

export const readRecentGames = (): RecentGameEntry[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = readRawStorage();
  return raw === null || raw.length === 0 ? [] : parseEntries(raw);
};

export const getRecentGameSlugsSnapshot = (): readonly string[] => {
  if (typeof window === "undefined") {
    return emptySlugs;
  }

  const raw = readRawStorage();
  if (snapshotCache.isInitialized && raw === snapshotCache.raw) {
    return snapshotCache.slugs;
  }

  snapshotCache.isInitialized = true;
  snapshotCache.raw = raw;
  snapshotCache.slugs =
    raw === null || raw.length === 0
      ? emptySlugs
      : parseEntries(raw).map((entry) => entry.slug);
  return snapshotCache.slugs;
};

export const getServerRecentGameSlugsSnapshot = (): readonly string[] =>
  emptySlugs;

const noopUnsubscribe = (): void => {
  // No-op unsubscribe for server rendering
};

export const subscribeRecentGames = (onChange: () => void): (() => void) => {
  if (typeof window === "undefined") {
    return noopUnsubscribe;
  }

  window.addEventListener("storage", onChange);
  window.addEventListener(changeEventName, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEventName, onChange);
  };
};

const didWriteRawStorage = (value: string): boolean => {
  try {
    window.localStorage.setItem(storageKey, value);
    return true;
  } catch {
    return false;
  }
};

export const recordRecentGame = (slug: string): void => {
  if (typeof window === "undefined") {
    return;
  }

  const existing = readRecentGames().filter((entry) => entry.slug !== slug);
  const updated: RecentGameEntry[] = [
    { playedAt: Date.now(), slug },
    ...existing,
  ].slice(0, maxRecentGames);
  const serialized = JSON.stringify(updated);

  if (!didWriteRawStorage(serialized)) {
    return;
  }
  snapshotCache.isInitialized = true;
  snapshotCache.raw = serialized;
  snapshotCache.slugs = updated.map((entry) => entry.slug);
  window.dispatchEvent(new Event(changeEventName));
};
