import React, { useState, useEffect } from 'react';
import {
  FileCode2,
  MousePointerClick,
  Terminal,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  NotebookPen,
  CheckCircle2
} from 'lucide-react';
import { CodeExplorerScript } from '../types/academy';

interface CodeExplorerProps {
  scripts: CodeExplorerScript[];
  isTechnicalMode: boolean;
  onSaveToScratchpad?: (note: string) => void;
}

export const CodeExplorer: React.FC<CodeExplorerProps> = ({
  scripts,
  isTechnicalMode,
  onSaveToScratchpad
}) => {
  const [activeScriptIdx, setActiveScriptIdx] = useState<number>(0);
  const [selectedLineIdx, setSelectedLineIdx] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveScriptIdx(0);
    setSelectedLineIdx(0);
  }, [scripts]);

  if (!scripts || scripts.length === 0) return null;

  const activeScript = scripts[activeScriptIdx] || scripts[0];
  const activeLine = activeScript.lines[selectedLineIdx] || activeScript.lines[0];

  const handleSelectScript = (idx: number) => {
    setActiveScriptIdx(idx);
    setSelectedLineIdx(0);
  };

  const handleSaveScript = () => {
    if (!onSaveToScratchpad) return;
    const rawCode = activeScript.lines.map((l) => l.code).join('\n');
    onSaveToScratchpad(
      `=== ${activeScript.title} (${activeScript.filename}) ===\nRun: ${activeScript.howToRunCommand}\n\n${rawCode}`
    );
    setCopiedId(activeScript.id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <section className="border border-emerald-500/40 bg-slate-900/70 rounded-xl p-6 space-y-6">
      {/* Header & Script Switcher Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-semibold text-emerald-400 mb-1 inline-flex items-center gap-1.5">
            <FileCode2 className="w-4 h-4" />
            Interactive Line-by-Line Code Explorer · Click Any Line of Code to Decode It
          </div>
          <h2 className="text-xl font-bold text-slate-100">
            Hands-On Annotated {activeScript.language} Scripts ({scripts.length} Real-World Examples)
          </h2>
        </div>

        {/* Script Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {scripts.map((script, idx) => {
            const isSelected = idx === activeScriptIdx;
            return (
              <button
                key={script.id}
                type="button"
                onClick={() => handleSelectScript(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-600 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                <span className="font-mono">#{idx + 1}</span>
                <span>{script.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Script Purpose Banner */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 rounded">
              {activeScript.filename}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-800 rounded">
              Language: {activeScript.language}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {activeScript.lines.length} Annotated Lines
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-1">
            {isTechnicalMode ? activeScript.purposeTechnical : activeScript.purposeSimple}
          </p>
        </div>

        {onSaveToScratchpad && (
          <button
            type="button"
            onClick={handleSaveScript}
            className="px-3.5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-700/50 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {copiedId === activeScript.id ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Saved to CTF Scratchpad!
              </>
            ) : (
              <>
                <NotebookPen className="w-3.5 h-3.5 text-emerald-400" />
                Send Script to Scratchpad
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Split View: Clickable Code Lines (Left) + Plain-English Line Decoder (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Clickable Source Code File */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-xs font-semibold text-slate-200">
                  {activeScript.filename}
                </span>
              </div>
              <span className="text-xs text-cyan-400 inline-flex items-center gap-1">
                <MousePointerClick className="w-3.5 h-3.5" />
                Click any line below to inspect
              </span>
            </div>

            <div className="p-3 space-y-1 font-mono text-xs sm:text-sm">
              {activeScript.lines.map((line, idx) => {
                const isSelected = idx === selectedLineIdx;
                return (
                  <button
                    key={line.lineNumber}
                    type="button"
                    onClick={() => setSelectedLineIdx(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between gap-3 cursor-pointer border ${
                      isSelected
                        ? 'bg-emerald-950/75 border-emerald-500 text-emerald-100 shadow-sm'
                        : 'bg-slate-900/40 border-transparent text-slate-300 hover:bg-slate-900 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1 overflow-x-auto">
                      <span
                        className={`select-none w-5 shrink-0 text-right font-mono text-xs pt-0.5 ${
                          isSelected ? 'text-emerald-400 font-bold' : 'text-slate-500'
                        }`}
                      >
                        {line.lineNumber}
                      </span>
                      <span className="whitespace-pre font-mono">{line.code}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-sans font-medium rounded shrink-0 ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950 font-semibold'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {line.conceptTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Terminal Execution & Sample Output Preview */}
          <div className="border-t border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                How You Run It in Linux & Expected Output:
              </span>
              <span className="font-mono text-emerald-400">{activeScript.howToRunCommand}</span>
            </div>
            <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {activeScript.sampleOutput}
            </pre>
          </div>
        </div>

        {/* Right Column: Active Line Plain-English Breakdown Card */}
        <div className="lg:col-span-5 bg-slate-950 border border-emerald-500/50 rounded-xl p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Active Line Header & Prev/Next Stepper */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  LINE {activeLine.lineNumber} OF {activeScript.lines.length}
                </span>
                <div className="text-sm font-bold text-slate-100 mt-0.5">
                  Concept: {activeLine.conceptTag}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedLineIdx((prev) =>
                      prev > 0 ? prev - 1 : activeScript.lines.length - 1
                    )
                  }
                  aria-label="Previous line"
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedLineIdx((prev) =>
                      prev < activeScript.lines.length - 1 ? prev + 1 : 0
                    )
                  }
                  aria-label="Next line"
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Highlighted Code Box */}
            <div className="p-3.5 rounded-lg bg-slate-900 border border-emerald-500/40 font-mono text-xs sm:text-sm text-emerald-200 overflow-x-auto whitespace-pre">
              {activeLine.code}
            </div>

            {/* 1. What This Line Does */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <div className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {isTechnicalMode
                  ? 'What This Line Does (Technical Breakdown)'
                  : 'What This Line Does (Plain English)'}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {isTechnicalMode
                  ? activeLine.whatItDoesTechnical
                  : activeLine.whatItDoesSimple}
              </p>
            </div>

            {/* 2. Why This Line Exists */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-cyan-800/50 space-y-1.5">
              <div className="text-xs font-semibold text-cyan-400">
                Why This Line Exists (What Happens Without It)
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeLine.whyItExists}
              </p>
            </div>

            {/* 3. Pro Tip or Beginner Pitfall */}
            {activeLine.proTipOrPitfall && (
              <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-700/50 space-y-1">
                <div className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  Beginner Watch-Out / CTF Pro Tip
                </div>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  {activeLine.proTipOrPitfall}
                </p>
              </div>
            )}
          </div>

          {/* Line Progress Dots */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Click any dot or line to jump:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {activeScript.lines.map((l, idx) => (
                <button
                  key={l.lineNumber}
                  type="button"
                  onClick={() => setSelectedLineIdx(idx)}
                  title={`Line ${l.lineNumber}: ${l.conceptTag}`}
                  className={`w-6 h-6 rounded text-xs font-mono transition-colors cursor-pointer ${
                    idx === selectedLineIdx
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {l.lineNumber}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
