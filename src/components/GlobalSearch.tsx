import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  Terminal,
  BookOpen,
  FileCode2,
  Copy,
  Check,
  Clock,
  ArrowRight,
  Star
} from 'lucide-react';
import {
  getSearchIndex,
  searchAcademy,
  SearchResultItem
} from '../lib/searchIndex';
import { safeGet, safeSet } from '../lib/backup';
import { useBookmarks } from '../lib/bookmarks';

const RECENT_SEARCHES_KEY = 'cyberforge.recentSearches';
const SUGGESTED_QUERIES = ['nmap', 'chmod', 'SUID', 'reverse shell', 'pipe'];

interface GlobalSearchProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSelectLesson: (moduleNumber?: number, lessonId?: string) => void;
  onOpenDrawer: (drawer: 'glossary' | 'cheatsheet') => void;
}

function loadRecentSearches(): string[] {
  const raw = safeGet(RECENT_SEARCHES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string').slice(0, 5);
    }
    return [];
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string, current: string[]): string[] {
  const trimmed = query.trim();
  if (!trimmed) return current;
  const deduped = [
    trimmed,
    ...current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())
  ].slice(0, 5);
  safeSet(RECENT_SEARCHES_KEY, JSON.stringify(deduped));
  return deduped;
}

function highlightMatches(text: string, queryWords: string[]): React.ReactNode {
  if (!text || queryWords.length === 0) return text;

  const escaped = queryWords
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .filter(Boolean);

  if (escaped.length === 0) return text;

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const isMatch = queryWords.some((w) => part.toLowerCase() === w.toLowerCase());
    if (isMatch) {
      return (
        <mark
          key={idx}
          className="bg-emerald-500/25 text-emerald-300 font-semibold rounded px-0.5"
        >
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  isOpen,
  onOpen,
  onClose,
  onSelectLesson,
  onOpenDrawer
}) => {
  const [query, setQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());
  const [copiedCheatId, setCopiedCheatId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { bookmarks, toggleBookmark } = useBookmarks();

  // Global keyboard shortcut listener: Ctrl/Cmd+K or "/" when NOT typing in an input/textarea/terminal/scratchpad
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName?.toUpperCase() ?? '';
      const isEditableField =
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        tagName === 'SELECT' ||
        Boolean(target?.isContentEditable);

      // If learner is typing inside an input, textarea, simulated terminal, or Scratchpad, do not hijack shortcuts
      if (isEditableField) {
        if (isOpen && e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
        return;
      }

      const isCmdOrCtrlK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const isSlash = !e.metaKey && !e.ctrlKey && !e.altKey && e.key === '/';

      if (isCmdOrCtrlK || isSlash) {
        e.preventDefault();
        if (isOpen && isCmdOrCtrlK) {
          onClose();
        } else if (!isOpen) {
          onOpen();
        }
      } else if (isOpen && e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onOpen, onClose]);

  // Lazily build search index the first time search opens and autofocus input
  useEffect(() => {
    if (!isOpen) return;
    getSearchIndex();
    setRecentSearches(loadRecentSearches());
    setActiveIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const queryWords = useMemo(
    () =>
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean),
    [query]
  );

  const results = useMemo(() => {
    if (!isOpen || queryWords.length === 0) {
      return { all: [], modules: [], glossary: [], cheats: [] };
    }
    return searchAcademy(query);
  }, [isOpen, query, queryWords.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleCopyCommand = (entryId: string, cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCheatId(entryId);
    setRecentSearches((prev) => saveRecentSearch(query, prev));
    window.setTimeout(() => {
      setCopiedCheatId((curr) => (curr === entryId ? null : curr));
    }, 1800);
  };

  const handleActivateResult = (item: SearchResultItem) => {
    setRecentSearches((prev) => saveRecentSearch(query, prev));

    if (item.kind === 'module') {
      onSelectLesson(item.target.moduleNumber, item.target.lessonId);
      onClose();
      return;
    }

    if (item.kind === 'glossary') {
      onOpenDrawer('glossary');
      onClose();
      return;
    }

    if (item.kind === 'cheat' && item.target.cheatCommand) {
      handleCopyCommand(item.id, item.target.cheatCommand);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }

    if (results.all.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.all.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.all.length) % results.all.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = results.all[activeIndex] || results.all[0];
      if (chosen) {
        handleActivateResult(chosen);
      }
    }
  };

  const getGlobalIndex = (itemId: string) =>
    results.all.findIndex((r) => r.id === itemId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 backdrop-blur-xs p-2 sm:p-4 pt-12 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        role="dialog"
        aria-modal="true"
        aria-label="Global Academy Search"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input Bar */}
        <div className="px-4 py-3.5 border-b border-slate-800 flex items-center gap-3 bg-slate-950/70">
          <Search className="w-5 h-5 text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search all lessons, glossary terms, and cheat sheet commands..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-2 py-1 text-xs font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / Empty State Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {queryWords.length === 0 ? (
            /* Empty Query State: Bookmarks (top, newest first) -> Suggested Hint -> Last 5 Recent Searches */
            <div className="space-y-5 py-2">
              {bookmarks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-amber-400 px-1">
                    <span className="font-mono uppercase tracking-wider font-bold inline-flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      Bookmarks ({bookmarks.length})
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {bookmarks.map((bm) => (
                      <div
                        key={bm.moduleId}
                        className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/50 transition-colors flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            const modMatch = bm.moduleId.match(/^mod-(\d+)$/);
                            if (modMatch) {
                              onSelectLesson(Number(modMatch[1]), undefined);
                            } else {
                              onSelectLesson(undefined, bm.moduleId);
                            }
                            onClose();
                          }}
                          className="flex-1 text-left text-xs sm:text-sm font-semibold text-slate-100 hover:text-amber-300 transition-colors cursor-pointer truncate flex items-center gap-2"
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                          <span className="truncate">{bm.title}</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(bm.moduleId, bm.title);
                          }}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors cursor-pointer shrink-0"
                          title="Remove bookmark"
                          aria-label={`Remove bookmark for ${bm.title}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="text-xs font-mono text-emerald-400 font-semibold">
                  Try: nmap, chmod, SUID, reverse shell, pipe
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUERIES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setQuery(sample)}
                      className="px-3 py-1.5 text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              {recentSearches.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                    <span className="font-mono uppercase tracking-wider inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        safeSet(RECENT_SEARCHES_KEY, JSON.stringify([]));
                        setRecentSearches([]);
                      }}
                      className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      Clear History
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((recent) => (
                      <button
                        key={recent}
                        type="button"
                        onClick={() => setQuery(recent)}
                        className="px-3 py-1.5 text-xs font-mono bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        {recent}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : results.all.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <div className="text-sm font-semibold text-slate-200">
                No matches found for "{query}"
              </div>
              <div className="text-xs text-slate-400 font-mono">
                Try: nmap, chmod, SUID, reverse shell, pipe
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* GROUP 1: LESSONS (MODULES 1–22) */}
              {results.modules.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold px-1 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    Lessons ({results.modules.length})
                  </div>
                  <div className="space-y-2">
                    {results.modules.map((item) => {
                      const idx = getGlobalIndex(item.id);
                      const isSelected = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleActivateResult(item)}
                          className={`w-full p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                            isSelected
                              ? 'bg-emerald-950/50 border-emerald-500/70 text-slate-100'
                              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-700'
                          }`}
                        >
                          <div className="space-y-1 min-w-0 flex-1">
                            {item.stage && (
                              <div className="text-[11px] font-mono text-emerald-400">
                                {item.stage}
                              </div>
                            )}
                            <div className="text-sm font-bold text-slate-100">
                              {highlightMatches(item.title, queryWords)}
                            </div>
                            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                              {highlightMatches(item.displaySnippet, queryWords)}
                            </p>
                          </div>
                          <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 rounded-lg inline-flex items-center gap-1 shrink-0 self-center">
                            Open Lesson
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* GROUP 2: GLOSSARY (INLINE 1-SENTENCE DEFINITION) */}
              {results.glossary.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold px-1 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Glossary ({results.glossary.length})
                  </div>
                  <div className="space-y-2">
                    {results.glossary.map((item) => {
                      const idx = getGlobalIndex(item.id);
                      const isSelected = idx === activeIndex;
                      return (
                        <div
                          key={item.id}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleActivateResult(item)}
                          className={`p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                            isSelected
                              ? 'bg-cyan-950/40 border-cyan-500/70'
                              : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-cyan-300 font-mono">
                              {highlightMatches(item.title, queryWords)}
                            </span>
                            {item.stage && (
                              <span className="text-[11px] font-mono text-slate-400">
                                {item.stage}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                            {highlightMatches(
                              item.target.simpleDefinition || item.displaySnippet,
                              queryWords
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* GROUP 3: CHEAT SHEET (COMMAND + DESCRIPTION + COPY BUTTON) */}
              {results.cheats.length > 0 && (
                <section className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold px-1 flex items-center gap-1.5">
                    <FileCode2 className="w-3.5 h-3.5" />
                    Cheat Sheet ({results.cheats.length})
                  </div>
                  <div className="space-y-2">
                    {results.cheats.map((item) => {
                      const idx = getGlobalIndex(item.id);
                      const isSelected = idx === activeIndex;
                      const cmdText = item.target.cheatCommand || item.title;
                      const isCopied = copiedCheatId === item.id;

                      return (
                        <div
                          key={item.id}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`p-3.5 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-amber-950/35 border-amber-500/70'
                              : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="font-mono text-xs sm:text-sm font-bold text-emerald-300 bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800 overflow-x-auto">
                              {highlightMatches(cmdText, queryWords)}
                            </div>
                            <p className="text-xs text-slate-200 leading-relaxed">
                              {highlightMatches(
                                item.target.cheatDescription || item.displaySnippet,
                                queryWords
                              )}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyCommand(item.id, cmdText)}
                            className="px-3 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-cyan-400" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open / Copy</span>
            <span>Esc Close</span>
          </div>
          <span>Shortcut: Ctrl/Cmd+K or /</span>
        </div>
      </div>
    </div>
  );
};
