import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  MousePointerClick,
  CheckCircle2,
  SlidersHorizontal,
  Terminal,
  Eye,
  EyeOff,
  ArrowRight,
  Award,
  Sparkles,
  NotebookPen,
  FileCode2
} from 'lucide-react';
import {
  CODE_ANALYSIS_CHALLENGES,
  CodeAnalysisChallenge,
  DefensiveCategory
} from '../data/codeAnalysisData';

interface CodeAnalysisLabProps {
  solvedSnippets: Record<string, boolean>;
  onSolveSnippet: (snippetId: string, xpReward: number) => void;
  isTechnicalMode: boolean;
  onToggleMode: (technical: boolean) => void;
  onSaveToScratchpad?: (note: string) => void;
}

export const CodeAnalysisLab: React.FC<CodeAnalysisLabProps> = ({
  solvedSnippets,
  onSolveSnippet,
  isTechnicalMode,
  onToggleMode,
  onSaveToScratchpad
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | DefensiveCategory>('All');
  const [activeId, setActiveId] = useState<string>(CODE_ANALYSIS_CHALLENGES[0].id);
  const [clickedLineMap, setClickedLineMap] = useState<Record<string, number>>({});
  const [revealFixMap, setRevealFixMap] = useState<Record<string, boolean>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const filteredChallenges =
    selectedCategory === 'All'
      ? CODE_ANALYSIS_CHALLENGES
      : CODE_ANALYSIS_CHALLENGES.filter((c) => c.category === selectedCategory);

  const activeChallenge: CodeAnalysisChallenge =
    CODE_ANALYSIS_CHALLENGES.find((c) => c.id === activeId) ||
    filteredChallenges[0] ||
    CODE_ANALYSIS_CHALLENGES[0];

  const isCurrentSolved = !!solvedSnippets[activeChallenge.id];
  const selectedLineNumber =
    clickedLineMap[activeChallenge.id] ??
    (isCurrentSolved ? activeChallenge.riskyLineNumber : undefined);
  const isFixRevealed = !!revealFixMap[activeChallenge.id];

  const solvedCount = CODE_ANALYSIS_CHALLENGES.filter((c) => !!solvedSnippets[c.id]).length;
  const totalLabXpEarned = CODE_ANALYSIS_CHALLENGES.reduce(
    (sum, c) => (solvedSnippets[c.id] ? sum + c.xpReward : sum),
    0
  );
  const totalPossibleLabXp = CODE_ANALYSIS_CHALLENGES.reduce((sum, c) => sum + c.xpReward, 0);

  const handleLineClick = (lineNumber: number) => {
    setClickedLineMap((prev) => ({
      ...prev,
      [activeChallenge.id]: lineNumber
    }));
    if (lineNumber === activeChallenge.riskyLineNumber) {
      onSolveSnippet(activeChallenge.id, activeChallenge.xpReward);
    }
  };

  const toggleRevealFix = () => {
    setRevealFixMap((prev) => ({
      ...prev,
      [activeChallenge.id]: !prev[activeChallenge.id]
    }));
  };

  const handleNextChallenge = () => {
    const currentIdx = CODE_ANALYSIS_CHALLENGES.findIndex(
      (c) => c.id === activeChallenge.id
    );
    const nextChallenge =
      CODE_ANALYSIS_CHALLENGES[(currentIdx + 1) % CODE_ANALYSIS_CHALLENGES.length];
    setSelectedCategory('All');
    setActiveId(nextChallenge.id);
  };

  const handleSendToScratchpad = () => {
    if (!onSaveToScratchpad) return;
    onSaveToScratchpad(
      [
        `=== [Code Analysis #${activeChallenge.number}: ${activeChallenge.title}] ===`,
        `Category: ${activeChallenge.category} | Language: ${activeChallenge.language}`,
        `Risky Line #${activeChallenge.riskyLineNumber}: ${
          activeChallenge.flawedLines.find(
            (l) => l.lineNumber === activeChallenge.riskyLineNumber
          )?.code || ''
        }`,
        `Defensive Principle: ${activeChallenge.defensivePrinciple}`,
        `How Fix Works: ${activeChallenge.howTheFixProtects}`
      ].join('\n')
    );
    setSavedNoticeId(activeChallenge.id);
    setTimeout(() => setSavedNoticeId(null), 2000);
  };

  const categoryBadgeColor = (cat: DefensiveCategory) => {
    switch (cat) {
      case 'Input Validation':
        return 'bg-amber-950/70 text-amber-300 border-amber-700/60';
      case 'Access Control':
        return 'bg-cyan-950/70 text-cyan-300 border-cyan-700/60';
      case 'Credential Handling':
        return 'bg-purple-950/70 text-purple-300 border-purple-700/60';
    }
  };

  const selectedLineObj = activeChallenge.flawedLines.find(
    (l) => l.lineNumber === selectedLineNumber
  );
  const clickedIsRisky = selectedLineNumber === activeChallenge.riskyLineNumber;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Banner & Simple/Technical Mode Toggle */}
      <div className="border-b border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Defensive Code Analysis Lab
            </span>
            <span aria-hidden="true">·</span>
            <span>8 Interactive Security Code Reviews</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-emerald-300">
              {solvedCount}/8 Solved ({totalLabXpEarned} / {totalPossibleLabXp} XP)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Spot the Flaw &amp; Harden the Code
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl">
            Click the line number in each snippet that introduces a security risk across{' '}
            <strong className="text-slate-200">Input Validation</strong>,{' '}
            <strong className="text-slate-200">Access Control</strong>, and{' '}
            <strong className="text-slate-200">Credential Handling</strong>. Then toggle{' '}
            <strong className="text-emerald-400">Reveal Secure Fix</strong> to inspect the side-by-side defensive diff.
          </p>
        </div>

        {/* Simple Mode vs Technical Mode Segmented Toggle */}
        <div className="flex flex-col items-start lg:items-end shrink-0 gap-1.5">
          <div className="text-xs text-slate-400 inline-flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            Explanation Depth Mode:
          </div>
          <div className="inline-flex p-1 bg-slate-900 border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => onToggleMode(false)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isTechnicalMode
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Simple Mode (Zero Jargon)
            </button>
            <button
              type="button"
              onClick={() => onToggleMode(true)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isTechnicalMode
                  ? 'bg-cyan-600 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Technical Mode (AppSec &amp; OS)
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Bar + 8 Snippet Selector Cards */}
      <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                'All',
                'Input Validation',
                'Access Control',
                'Credential Handling'
              ] as const
            ).map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? CODE_ANALYSIS_CHALLENGES.length
                  : CODE_ANALYSIS_CHALLENGES.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    const firstInCat =
                      cat === 'All'
                        ? CODE_ANALYSIS_CHALLENGES[0]
                        : CODE_ANALYSIS_CHALLENGES.find((c) => c.category === cat);
                    if (firstInCat) setActiveId(firstInCat.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-slate-950 border-emerald-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-emerald-400 inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            +150 XP per solved snippet
          </div>
        </div>

        {/* 8 Snippet Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {filteredChallenges.map((item) => {
            const isSelected = item.id === activeChallenge.id;
            const isSolved = !!solvedSnippets[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-slate-950 border-emerald-500 text-slate-100 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800/90 text-slate-300 hover:bg-slate-950 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-emerald-400">
                    #{item.number} · {item.language}
                  </span>
                  {isSolved ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/60">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Solved
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-400">
                      +{item.xpReward} XP
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold text-slate-100 leading-snug">
                  {item.title}
                </div>
                <div>
                  <span
                    className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${categoryBadgeColor(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Challenge Workspace */}
      <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
        {/* Challenge Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-slate-950 text-emerald-400 border border-slate-800 rounded">
                Snippet #{activeChallenge.number} of 8
              </span>
              <span className="px-2.5 py-0.5 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                Language: {activeChallenge.language}
              </span>
              <span
                className={`px-2.5 py-0.5 text-xs font-semibold rounded border ${categoryBadgeColor(
                  activeChallenge.category
                )}`}
              >
                Category: {activeChallenge.category}
              </span>
              {isCurrentSolved && (
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-600/60 rounded inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  +{activeChallenge.xpReward} XP Earned
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-slate-100">
              {activeChallenge.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isTechnicalMode
                ? activeChallenge.contextTechnical
                : activeChallenge.contextSimple}
            </p>
          </div>

          {onSaveToScratchpad && (
            <button
              type="button"
              onClick={handleSendToScratchpad}
              className="px-3.5 py-2 text-xs font-semibold bg-slate-950 hover:bg-slate-800 text-emerald-300 border border-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {savedNoticeId === activeChallenge.id ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Saved to Scratchpad!
                </>
              ) : (
                <>
                  <NotebookPen className="w-3.5 h-3.5 text-emerald-400" />
                  Save Note to Scratchpad
                </>
              )}
            </button>
          )}
        </div>

        {/* STEP 1 & 2: Clickable Code Lines (Left) + Instant Conceptual Explanation (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Step 1: Clickable Code Snippet */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Step 1: Click the Risky Line Number Below
                  </span>
                </div>
                <span className="text-xs text-cyan-400 inline-flex items-center gap-1">
                  <MousePointerClick className="w-3.5 h-3.5" />
                  Click any line to test it
                </span>
              </div>

              <div className="p-3.5 space-y-1.5 font-mono text-xs sm:text-sm">
                {activeChallenge.flawedLines.map((line) => {
                  const isLineSelected = selectedLineNumber === line.lineNumber;
                  const isThisLineRisky =
                    line.lineNumber === activeChallenge.riskyLineNumber;

                  let rowStyle =
                    'bg-slate-900/50 border-slate-800/80 text-slate-200 hover:bg-slate-900 hover:border-slate-700';
                  let badgeText = `Line ${line.lineNumber}`;
                  let badgeStyle = 'bg-slate-950 text-slate-400 border-slate-800';

                  if (isLineSelected && isThisLineRisky) {
                    rowStyle =
                      'bg-amber-950/70 border-amber-500 text-amber-100 shadow-sm';
                    badgeText = 'RISKY LINE FOUND!';
                    badgeStyle =
                      'bg-amber-500 text-slate-950 border-amber-400 font-bold';
                  } else if (isLineSelected && !isThisLineRisky) {
                    rowStyle =
                      'bg-cyan-950/40 border-cyan-500/70 text-cyan-100';
                    badgeText = 'Safe Line';
                    badgeStyle =
                      'bg-cyan-950 text-cyan-300 border-cyan-700 font-semibold';
                  } else if (isCurrentSolved && isThisLineRisky) {
                    rowStyle =
                      'bg-amber-950/50 border-amber-500/70 text-amber-100';
                    badgeText = 'Risky Line';
                    badgeStyle =
                      'bg-amber-950 text-amber-300 border-amber-600 font-semibold';
                  }

                  return (
                    <button
                      key={line.lineNumber}
                      type="button"
                      onClick={() => handleLineClick(line.lineNumber)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all flex items-center justify-between gap-3 cursor-pointer ${rowStyle}`}
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1 overflow-x-auto">
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 shrink-0 select-none">
                          #{line.lineNumber}
                        </span>
                        <span className="whitespace-pre pt-0.5">{line.code}</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-[11px] font-sans rounded border shrink-0 ${badgeStyle}`}
                      >
                        {badgeText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-4 py-3 bg-slate-900/70 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                Tip: Clicking a safe line explains why that line is safe. Clicking the risky line unlocks the breakdown!
              </span>
              <button
                type="button"
                onClick={toggleRevealFix}
                className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isFixRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    Hide Secure Fix Diff
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Reveal Secure Fix
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Step 2: Instant Plain-English Conceptual Explanation Panel */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
            {!selectedLineNumber ? (
              <div className="my-auto text-center space-y-3 py-8 px-4">
                <MousePointerClick className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-slate-100">
                  Step 2: Click Any Line on the Left to Inspect It
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Look closely at how user input, file permissions, or secrets are handled. Which line creates a security risk?
                </p>
              </div>
            ) : !clickedIsRisky ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    LINE #{selectedLineNumber} IS SAFE · KEEP LOOKING!
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto whitespace-pre">
                  {selectedLineObj?.code}
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/60 space-y-1.5">
                  <div className="text-xs font-semibold text-cyan-300">
                    Why Line #{selectedLineNumber} Is Not the Flaw:
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {selectedLineObj?.safeNote}
                  </p>
                </div>

                <p className="text-xs text-slate-400">
                  Try clicking another line in the snippet on the left to find the vulnerable line!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      BULLSEYE! LINE #{activeChallenge.riskyLineNumber} IS THE RISKY LINE
                    </span>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Category: {activeChallenge.category}
                    </div>
                  </div>
                  <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                </div>

                {/* Why That Line Is Risky */}
                <div className="p-3.5 rounded-xl bg-amber-950/35 border border-amber-700/60 space-y-1.5">
                  <div className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isTechnicalMode
                      ? 'Why Line #' + activeChallenge.riskyLineNumber + ' Is Risky (Technical Analysis)'
                      : 'Why Line #' + activeChallenge.riskyLineNumber + ' Is Risky (Plain English)'}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {isTechnicalMode
                      ? activeChallenge.whyRiskyTechnical
                      : activeChallenge.whyRiskySimple}
                  </p>
                </div>

                {/* Cyber-Linux Server Impact */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-800/50 space-y-1.5">
                  <div className="text-xs font-semibold text-cyan-400 inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    How It Impacts the App &amp; Linux Server
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {activeChallenge.linuxServerImpact}
                  </p>
                </div>

                {/* Core Defensive Rule */}
                <div className="p-3.5 rounded-xl bg-emerald-950/35 border border-emerald-700/50 space-y-1">
                  <div className="text-xs font-semibold text-emerald-300">
                    Core Defensive Rule:
                  </div>
                  <p className="text-xs text-emerald-100 leading-relaxed">
                    {activeChallenge.defensivePrinciple}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Action Bar in Right Panel */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggleRevealFix}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-700/60 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {isFixRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    Hide Secure Fix
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Step 3: Reveal Secure Fix
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNextChallenge}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Next Snippet
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* STEP 3: "Reveal Secure Fix" Side-by-Side Diff View */}
        {isFixRevealed && (
          <div className="border-t border-slate-800 pt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-emerald-400">
                  Step 3 · Side-by-Side Defensive Code Diff
                </div>
                <h3 className="text-base font-bold text-slate-100">
                  Flawed Pattern vs. Hardened Defensive Version ({activeChallenge.language})
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Red (-): Risky Pattern Removed · Green (+): Defensive Fix Added
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left Diff Card: Flawed Pattern */}
              <div className="border border-amber-700/60 bg-slate-950 rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-4 py-2.5 bg-amber-950/60 border-b border-amber-800/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-300">
                      Flawed Pattern (Before Fix)
                    </span>
                    <span className="text-xs font-mono text-amber-400">
                      Risky Line #{activeChallenge.riskyLineNumber}
                    </span>
                  </div>
                  <div className="p-3.5 font-mono text-xs space-y-1.5">
                    {activeChallenge.flawedLines.map((line) => {
                      const isRisky =
                        line.lineNumber === activeChallenge.riskyLineNumber;
                      return (
                        <div
                          key={line.lineNumber}
                          className={`px-2.5 py-1.5 rounded flex items-start gap-2.5 overflow-x-auto ${
                            isRisky
                              ? 'bg-amber-950/80 border border-amber-500/70 text-amber-200 font-semibold'
                              : 'text-slate-400'
                          }`}
                        >
                          <span className="w-5 select-none shrink-0 text-right">
                            {isRisky ? '-' : line.lineNumber}
                          </span>
                          <span className="whitespace-pre">{line.code}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Diff Card: Hardened Defensive Version */}
              <div className="border border-emerald-700/60 bg-slate-950 rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-4 py-2.5 bg-emerald-950/60 border-b border-emerald-800/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-300">
                      Hardened Defensive Version (After Fix)
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      {activeChallenge.category} Hardened
                    </span>
                  </div>
                  <div className="p-3.5 font-mono text-xs space-y-1.5">
                    {activeChallenge.hardenedDiffLines.map((line) => {
                      const isAdded = line.status === 'added';
                      return (
                        <div
                          key={line.lineNumber}
                          className={`px-2.5 py-1.5 rounded flex items-start gap-2.5 overflow-x-auto ${
                            isAdded
                              ? 'bg-emerald-950/80 border border-emerald-500/70 text-emerald-200 font-semibold'
                              : 'text-slate-300'
                          }`}
                        >
                          <span className="w-5 select-none shrink-0 text-right">
                            {isAdded ? '+' : line.lineNumber}
                          </span>
                          <span className="whitespace-pre">{line.code}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* How the Defensive Fix Protects the Server */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-700/50 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <span className="font-semibold text-emerald-400 mr-1.5">
                How This Fix Protects the Application &amp; Linux Server:
              </span>
              {activeChallenge.howTheFixProtects}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
