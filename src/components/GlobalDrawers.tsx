import React, { useState, useRef } from 'react';
import { X, Search, BookOpen, FileCode2, NotebookPen, Copy, Check, Trash2, FilePlus2 } from 'lucide-react';
import { GLOSSARY_TERMS, CHEAT_SHEET_ENTRIES } from '../data/glossaryAndCheatsheet';
import { buildBoxNoteTemplate } from '../data/boxNoteTemplate';
import { CheatSheetEntry, GlossaryTerm } from '../types/academy';

interface GlobalDrawersProps {
  activeDrawer: 'glossary' | 'cheatsheet' | 'scratchpad' | null;
  onClose: () => void;
  scratchpadText: string;
  onChangeScratchpad: (val: string) => void;
  isTechnicalMode: boolean;
}

export const GlobalDrawers: React.FC<GlobalDrawersProps> = ({
  activeDrawer,
  onClose,
  scratchpadText,
  onChangeScratchpad,
  isTechnicalMode
}) => {
  const [glossarySearch, setGlossarySearch] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] = useState<'All' | GlossaryTerm['category']>('All');
  const [cheatCategory, setCheatCategory] = useState<'All' | CheatSheetEntry['category']>('All');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [templateToast, setTemplateToast] = useState<boolean>(false);

  const scratchpadTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const textareaHadFocusRef = useRef<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  if (!activeDrawer) return null;

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const matchesCat = glossaryCategory === 'All' || item.category === glossaryCategory;
    const q = glossarySearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.simpleDefinition.toLowerCase().includes(q) ||
      item.analogy.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const filteredCheats = CHEAT_SHEET_ENTRIES.filter(
    (entry) => cheatCategory === 'All' || entry.category === cheatCategory
  );

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1800);
  };

  const handleInsertBoxNoteTemplate = () => {
    const textarea = scratchpadTextareaRef.current;
    const isFocused =
      textarea !== null &&
      (document.activeElement === textarea || textareaHadFocusRef.current);

    // Never erase or replace existing notes (even if text is highlighted, insert at selectionEnd)
    const rawPos =
      isFocused && typeof textarea.selectionEnd === 'number'
        ? textarea.selectionEnd
        : scratchpadText.length;
    const insertPos = Math.max(0, Math.min(rawPos, scratchpadText.length));

    const template = buildBoxNoteTemplate(new Date());
    const hasExistingNotes = scratchpadText.trim().length > 0;
    const prefix = hasExistingNotes ? '\n\n' : '';

    const before = scratchpadText.slice(0, insertPos);
    const after = scratchpadText.slice(insertPos);
    const suffix = after.length > 0 && !after.startsWith('\n') ? '\n\n' : '';

    const updatedNotes = `${before}${prefix}${template}${suffix}${after}`;
    onChangeScratchpad(updatedNotes);

    const targetLineMarker = 'Box / room name:';
    const markerIdx = template.indexOf(targetLineMarker);
    const cursorOffset =
      markerIdx !== -1
        ? before.length + prefix.length + markerIdx + targetLineMarker.length
        : before.length + prefix.length;

    requestAnimationFrame(() => {
      const el = scratchpadTextareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(cursorOffset, cursorOffset);
      }
    });

    setTemplateToast(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setTemplateToast(false);
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {activeDrawer === 'glossary' && (
              <>
                <BookOpen className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-slate-100">
                    Zero-Jargon Beginner Glossary
                  </h2>
                  <p className="text-xs text-slate-400">
                    Every Linux, Networking & CTF term explained in 1 everyday sentence
                  </p>
                </div>
              </>
            )}
            {activeDrawer === 'cheatsheet' && (
              <>
                <FileCode2 className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-slate-100">
                    CTF Command Cheat Sheet
                  </h2>
                  <p className="text-xs text-slate-400">
                    Copy-ready Linux, Nmap, Web & PrivEsc commands with plain-English notes
                  </p>
                </div>
              </>
            )}
            {activeDrawer === 'scratchpad' && (
              <>
                <NotebookPen className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-slate-100">
                    CTF Target Scratchpad
                  </h2>
                  <p className="text-xs text-slate-400">
                    Auto-saved in localStorage · Track Target IPs, Open Ports & Captured Flags
                  </p>
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* 1. GLOSSARY DRAWER */}
          {activeDrawer === 'glossary' && (
            <>
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    placeholder="Search any term (e.g. port, root, shell, cookie, daemon, flag)..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Linux', 'Networking', 'Web', 'CTF'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGlossaryCategory(cat)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        glossaryCategory === cat
                          ? 'bg-emerald-600 text-slate-950 font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {filteredTerms.map((item) => (
                  <div
                    key={item.term}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono text-sm font-semibold text-emerald-300">
                        {item.term}
                      </span>
                      <span>{item.category}</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {item.simpleDefinition}
                    </p>
                    <div className="text-xs text-cyan-300/90 bg-slate-900/90 border border-slate-800/80 rounded-lg p-2.5">
                      <span className="font-semibold text-cyan-400 mr-1.5">
                        Everyday Analogy:
                      </span>
                      {item.analogy}
                    </div>
                    {isTechnicalMode && (
                      <div className="text-xs text-slate-400 font-mono pt-1">
                        Tech Spec: {item.technicalNote}
                      </div>
                    )}
                  </div>
                ))}
                {filteredTerms.length === 0 && (
                  <div className="text-center py-8 text-sm text-slate-400">
                    No matching terms found. Try searching for &quot;port&quot;, &quot;IP&quot;, or &quot;shell&quot;.
                  </div>
                )}
              </div>
            </>
          )}

          {/* 2. CHEAT SHEET DRAWER */}
          {activeDrawer === 'cheatsheet' && (
            <>
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Linux', 'Nmap', 'Web', 'PrivEsc'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCheatCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      cheatCategory === cat
                        ? 'bg-cyan-600 text-slate-950 font-semibold'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {cat === 'PrivEsc' ? 'PrivEsc (Become Root)' : cat}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredCheats.map((entry) => (
                  <div
                    key={entry.command}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-xs sm:text-sm text-emerald-300 font-semibold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                        $ {entry.command}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(entry.command)}
                        className="px-2.5 py-1 text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedCmd === entry.command ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {entry.plainEnglish}
                    </p>
                    <div className="text-xs text-slate-400">
                      <span className="text-cyan-400 font-medium mr-1">When to use in CTFs:</span>
                      {entry.whenToUseInCtf}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 3. CTF SCRATCHPAD DRAWER */}
          {activeDrawer === 'scratchpad' && (
            <div className="flex flex-col h-full space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">
                    Quick Templates:
                  </span>
                  {templateToast && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-950/90 text-emerald-300 border border-emerald-700/60"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Template inserted
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onPointerDown={() => {
                      textareaHadFocusRef.current =
                        document.activeElement === scratchpadTextareaRef.current;
                    }}
                    onClick={handleInsertBoxNoteTemplate}
                    className="min-h-9 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-emerald-300 border border-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation"
                  >
                    <FilePlus2 className="w-3.5 h-3.5 text-emerald-400" />
                    Insert Box Note Template
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeScratchpad('')}
                    className="min-h-9 px-2.5 py-1.5 text-xs font-medium bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                </div>
              </div>

              <textarea
                ref={scratchpadTextareaRef}
                value={scratchpadText}
                onChange={(e) => onChangeScratchpad(e.target.value)}
                rows={18}
                placeholder="Track your target IPs, open ports, hidden directories, credentials, and flag{...} values here..."
                className="w-full flex-1 p-4 font-mono text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500 leading-relaxed resize-none"
              />

              <div className="text-xs text-slate-500 flex items-center justify-between">
                <span>Saved automatically to your browser localStorage</span>
                <span className="font-mono">{scratchpadText.length} chars</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
