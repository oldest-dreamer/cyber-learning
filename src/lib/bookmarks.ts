import { useState, useEffect, useCallback } from 'react';

export const BOOKMARKS_STORAGE_KEY = 'cyberforge.bookmarks';
const BOOKMARKS_EVENT_NAME = 'cyberforge:bookmarks-updated';

export interface LessonBookmark {
  moduleId: string;
  title: string;
  savedAt: string;
}

export function getBookmarks(): LessonBookmark[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter(
      (item): item is LessonBookmark =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.moduleId === 'string' &&
        typeof item.title === 'string' &&
        typeof item.savedAt === 'string'
    );
    return valid.sort((a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt));
  } catch {
    return [];
  }
}

function saveBookmarksList(list: LessonBookmark[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(BOOKMARKS_EVENT_NAME));
  } catch {
    // ignore storage errors
  }
}

export function isBookmarked(id: string): boolean {
  if (!id) return false;
  return getBookmarks().some((bm) => bm.moduleId === id);
}

export function toggleBookmark(id: string, title: string): LessonBookmark[] {
  if (!id) return getBookmarks();
  const current = getBookmarks();
  const exists = current.some((bm) => bm.moduleId === id);
  const next = exists
    ? current.filter((bm) => bm.moduleId !== id)
    : [
        {
          moduleId: id,
          title: title || id,
          savedAt: new Date().toISOString()
        },
        ...current
      ];
  saveBookmarksList(next);
  return next;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<LessonBookmark[]>(() => getBookmarks());

  useEffect(() => {
    const syncBookmarks = () => {
      setBookmarks(getBookmarks());
    };

    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === BOOKMARKS_STORAGE_KEY) {
        syncBookmarks();
      }
    };

    window.addEventListener(BOOKMARKS_EVENT_NAME, syncBookmarks);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(BOOKMARKS_EVENT_NAME, syncBookmarks);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const checkIsBookmarked = useCallback(
    (id: string) => bookmarks.some((bm) => bm.moduleId === id),
    [bookmarks]
  );

  const handleToggleBookmark = useCallback((id: string, title: string) => {
    const updated = toggleBookmark(id, title);
    setBookmarks(updated);
    return updated;
  }, []);

  return {
    bookmarks,
    isBookmarked: checkIsBookmarked,
    toggleBookmark: handleToggleBookmark
  };
}
