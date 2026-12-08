/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  Lock,
  BookOpen,
  FileCode2,
  NotebookPen,
  Award,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Terminal
} from 'lucide-react';
import { CURRICULUM_STAGES } from './data/curriculum';
import { GLOSSARY_TERMS } from './data/glossaryAndCheatsheet';
import { Lesson, ModuleItem, StageItem } from './types/academy';
import { LessonView } from './components/LessonView';
import { GlobalDrawers } from './components/GlobalDrawers';

const STORAGE_KEYS = {
  COMPLETED_LESSONS: 'cyberforge_completed_lessons_v1',
  TOTAL_XP: 'cyberforge_total_xp_v1',
  SCRATCHPAD: 'cyberforge_scratchpad_v1',
  TECH_MODE: 'cyberforge_tech_mode_v1'
};

const DEFAULT_SCRATCHPAD = `=== CYBERFORGE CTF FIELD NOTES ===
[Module 1 - Linux Tree]
- Target: 10.10.10.11
- Key Command: ls -la (reveals hidden dot-files)

[Module 2 - Networking & Ports]
- Target IP: 10.10.14.88
- Key Command: nmap -sV 10.10.14.88

[Module 3 - First Web CTF Box]
- Target URL: http://10.10.99.42
- Checklist: curl -i -> /robots.txt -> gobuster`;

export default function App() {
  // Flatten all active lessons from Stage 0 and Stage 1
  const allActiveLessons: Lesson[] = CURRICULUM_STAGES.flatMap((stage) =>
    stage.modules.flatMap((mod) => mod.lessons)
  );

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    allActiveLessons[0]?.id || 'lesson-1-1'
  );
  const [previewLockedModule, setPreviewLockedModule] = useState<{
    stage: StageItem;
    module: ModuleItem;
  } | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    'stage-0': true,
    'stage-1': true,
    'stage-2': true,
    'stage-3': true,
    'stage-4': true,
    'stage-5': true
  });

  // Persistent state in localStorage
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPLETED_LESSONS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [totalXp, setTotalXp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TOTAL_XP);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [scratchpadText, setScratchpadText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SCRATCHPAD);
      return saved !== null ? saved : DEFAULT_SCRATCHPAD;
    } catch {
      return DEFAULT_SCRATCHPAD;
    }
  });

  const [isTechnicalMode, setIsTechnicalMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.TECH_MODE) === 'true';
    } catch {
      return false;
    }
  });

  // Global slide-out drawers: 'glossary' | 'cheatsheet' | 'scratchpad' | null
  const [activeDrawer, setActiveDrawer] = useState<
    'glossary' | 'cheatsheet' | 'scratchpad' | null
  >(null);

  // Instant glossary quick-peek bar state
  const [quickTerm, setQuickTerm] = useState<string>(GLOSSARY_TERMS[0].term);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLETED_LESSONS, JSON.stringify(completedLessons));
    } catch {
      // ignore storage errors
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TOTAL_XP, String(totalXp));
    } catch {
      // ignore
    }
  }, [totalXp]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SCRATCHPAD, scratchpadText);
    } catch {
      // ignore
    }
  }, [scratchpadText]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TECH_MODE, String(isTechnicalMode));
    } catch {
      // ignore
    }
  }, [isTechnicalMode]);

  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    if (!completedLessons[lessonId]) {
      setCompletedLessons((prev) => ({ ...prev, [lessonId]: true }));
      setTotalXp((prev) => prev + xpReward);
    }
  };

  const handleAppendScratchpad = (note: string) => {
    setScratchpadText((prev) => `${prev.trim()}\n\n${note}`);
    setActiveDrawer('scratchpad');
  };

  const currentLessonIndex = allActiveLessons.findIndex((l) => l.id === selectedLessonId);
  const currentLesson =
    allActiveLessons[currentLessonIndex] || allActiveLessons[0];
  const hasNextLesson = currentLessonIndex < allActiveLessons.length - 1;

  const completedCount = allActiveLessons.filter((l) => completedLessons[l.id]).length;
  const progressPercent = Math.round((completedCount / allActiveLessons.length) * 100);

  const handleJumpToNextUnsolved = () => {
    setPreviewLockedModule(null);
    const nextUnsolved = allActiveLessons.find((l) => !completedLessons[l.id]);
    if (nextUnsolved) {
      setSelectedLessonId(nextUnsolved.id);
    } else if (hasNextLesson) {
      setSelectedLessonId(allActiveLessons[currentLessonIndex + 1].id);
    } else {
      setSelectedLessonId(allActiveLessons[0].id);
    }
  };

  const selectedQuickGlossary =
    GLOSSARY_TERMS.find((g) => g.term === quickTerm) || GLOSSARY_TERMS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* ===================================================================
          TOP BAR CONTRACT (3 ZONES: Brand — 4 Single-Line Links — 1 CTA)
      =================================================================== */}
      <header className="flex items-center justify-between gap-8 px-6 py-3.5 border-b border-slate-800 bg-slate-950/95 sticky top-0 z-30">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setPreviewLockedModule(null);
            setSelectedLessonId(allActiveLessons[0].id);
          }}
          className="text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 font-display"
        >
          CyberForge Academy
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setPreviewLockedModule(null);
            }}
            className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Curriculum
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('glossary')}
            className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Glossary
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('cheatsheet')}
            className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cheat Sheet
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('scratchpad')}
            className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Scratchpad
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleJumpToNextUnsolved}
            className="px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {completedCount === allActiveLessons.length ? 'Review Labs' : 'Next Unsolved Lab'}
          </button>
        </div>
      </header>

      {/* ===================================================================
          WORKSPACE TOOLBAR (Sidebar Toggle + Instant Glossary Bar + Drawers)
      =================================================================== */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-300 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {sidebarOpen ? (
              <>
                <PanelLeftClose className="w-3.5 h-3.5 text-emerald-400" />
                Hide Roadmap
              </>
            ) : (
              <>
                <PanelLeftOpen className="w-3.5 h-3.5 text-emerald-400" />
                Show 5-Stage Roadmap
              </>
            )}
          </button>

          {/* Instant 1-Click Beginner Term Decoder */}
          <div className="hidden xl:flex items-center gap-2 text-xs bg-slate-950 border border-slate-800 rounded-lg px-3 py-1">
            <span className="text-slate-400 font-medium whitespace-nowrap">
              Instant Term Decoder:
            </span>
            <select
              value={quickTerm}
              onChange={(e) => setQuickTerm(e.target.value)}
              aria-label="Instant beginner term decoder"
              className="bg-slate-900 text-emerald-300 font-mono text-xs px-2 py-0.5 rounded border border-slate-800 focus:outline-none"
            >
              {GLOSSARY_TERMS.map((g) => (
                <option key={g.term} value={g.term}>
                  {g.term}
                </option>
              ))}
            </select>
            <span className="text-slate-300 max-w-md truncate" title={selectedQuickGlossary.simpleDefinition}>
              {selectedQuickGlossary.simpleDefinition}
            </span>
          </div>
        </div>

        {/* Always 1-Click Away Global Tool Buttons + XP Readout */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveDrawer('glossary')}
            className="px-3 py-1.5 text-xs font-medium bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            Glossary ({GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('cheatsheet')}
            className="px-3 py-1.5 text-xs font-medium bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
            Cheat Sheet
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('scratchpad')}
            className="px-3 py-1.5 text-xs font-medium bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <NotebookPen className="w-3.5 h-3.5 text-amber-400" />
            CTF Scratchpad
          </button>
          <div className="px-3 py-1.5 text-xs font-mono font-semibold bg-emerald-950/50 text-emerald-300 border border-emerald-800/60 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            {totalXp} XP
          </div>
        </div>
      </div>

      {/* ===================================================================
          MAIN BODY: COLLAPSIBLE 5-STAGE SIDEBAR + LESSON WORKSPACE
      =================================================================== */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Collapsible Sidebar (5 Stages / 15 Modules) */}
        {sidebarOpen && (
          <aside className="w-80 sm:w-88 shrink-0 border-r border-slate-800 bg-slate-900/50 flex flex-col h-[calc(100vh-105px)] sticky top-[105px]">
            {/* Progress & XP Summary Box */}
            <div className="p-4 border-b border-slate-800 bg-slate-950/60 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">
                  Academy Progress (Stages 0–5)
                </span>
                <span className="font-mono text-emerald-400 font-semibold">
                  {completedCount}/{allActiveLessons.length} Labs ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${Math.max(6, progressPercent)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Rank: {totalXp >= 5000 ? 'CTF Ready Grandmaster' : totalXp >= 4000 ? 'Root Escalator' : totalXp >= 3500 ? 'Foothold Architect' : totalXp >= 3000 ? 'Reverse Shell Handler' : totalXp >= 2600 ? 'Web Exploit Hunter' : totalXp >= 2200 ? 'Mini-Box Conqueror' : totalXp >= 1800 ? 'Recon Specialist' : totalXp >= 1200 ? 'Linux Power User' : totalXp >= 900 ? 'Pipeline Architect' : totalXp >= 600 ? 'File Detective' : totalXp >= 300 ? 'CTF Operator' : 'Zero-Assumption Cadet'}</span>
                <span className="font-mono text-slate-300">{totalXp} / 5350 XP</span>
              </div>
            </div>

            {/* 5 Stages / 15 Modules Accordion List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {CURRICULUM_STAGES.map((stage) => {
                const isExpanded = !!expandedStages[stage.id];
                const isStageActive = stage.status === 'active';

                return (
                  <div
                    key={stage.id}
                    className="border border-slate-800/90 rounded-xl bg-slate-950/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStages((prev) => ({
                          ...prev,
                          [stage.id]: !prev[stage.id]
                        }))
                      }
                      className="w-full p-3 text-left flex items-start justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-mono font-semibold text-emerald-400">
                          Stage {stage.number} ·{' '}
                          {isStageActive ? 'Active Foundation' : 'Ready to Unlock / Load Next'}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                          {stage.title.replace(/^Stage \d+:\s*/, '')}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-2.5 pb-2.5 pt-1 border-t border-slate-900 space-y-1.5">
                        {stage.modules.map((mod) => {
                          const firstLesson = mod.lessons[0];
                          const isDone = firstLesson ? !!completedLessons[firstLesson.id] : false;
                          const isSelected =
                            (!previewLockedModule &&
                              firstLesson &&
                              firstLesson.id === selectedLessonId) ||
                            previewLockedModule?.module.id === mod.id;

                          return (
                            <button
                              key={mod.id}
                              type="button"
                              onClick={() => {
                                if (mod.unlocked && firstLesson) {
                                  setPreviewLockedModule(null);
                                  setSelectedLessonId(firstLesson.id);
                                } else {
                                  setPreviewLockedModule({ stage, module: mod });
                                }
                              }}
                              className={`w-full p-2.5 rounded-lg text-left transition-colors flex items-start gap-2.5 cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-950/60 border border-emerald-500/60 text-slate-100'
                                  : 'hover:bg-slate-900 text-slate-300 border border-transparent'
                              }`}
                            >
                              {mod.unlocked ? (
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                                    isDone ? 'text-emerald-400' : 'text-slate-600'
                                  }`}
                                />
                              ) : (
                                <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-semibold leading-snug">
                                  {mod.title}
                                </div>
                                <div className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                                  {mod.summary}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Main Content Canvas */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 pt-8">
          {previewLockedModule ? (
            /* Clean Roadmap Syllabus Preview when user clicks a Stage 2–5 "Ready to Unlock / Load Next" module */
            <div className="max-w-3xl mx-auto border border-slate-800 bg-slate-900/60 rounded-xl p-8 space-y-6 my-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400 font-semibold">
                  {previewLockedModule.stage.title} · Ready to Unlock / Load Next
                </span>
                <Lock className="w-5 h-5 text-cyan-400" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-slate-100">
                  {previewLockedModule.module.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {previewLockedModule.module.summary}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
                <div className="font-semibold text-emerald-400">
                  Why This Module Comes After Stage 0 & Stage 1:
                </div>
                <p className="leading-relaxed">
                  CyberForge Academy teaches with a strict zero-assumption guarantee. Completing{' '}
                  <strong>Stage 0 (Modules 1 & 2)</strong> and <strong>Stage 1 (Module 3)</strong>{' '}
                  first ensures every command, port number, and HTTP header in{' '}
                  <strong>Module {previewLockedModule.module.number}</strong> feels natural and effortless.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleJumpToNextUnsolved}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Return to Current Active Lab
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewLockedModule(null);
                    setSelectedLessonId(allActiveLessons[0].id);
                  }}
                  className="px-4 py-2.5 text-xs sm:text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                  Go to Module 1 (Linux Basics)
                </button>
              </div>
            </div>
          ) : (
            <LessonView
              lesson={currentLesson}
              isTechnicalMode={isTechnicalMode}
              onToggleMode={setIsTechnicalMode}
              isCompleted={!!completedLessons[currentLesson.id]}
              onCompleteLesson={handleCompleteLesson}
              onNextLesson={() => {
                if (hasNextLesson) {
                  setSelectedLessonId(allActiveLessons[currentLessonIndex + 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              hasNextLesson={hasNextLesson}
              onSaveToScratchpad={handleAppendScratchpad}
            />
          )}
        </main>
      </div>

      {/* Global Slide-Out Drawers (Glossary, Cheat Sheet, Scratchpad) */}
      <GlobalDrawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        scratchpadText={scratchpadText}
        onChangeScratchpad={setScratchpadText}
        isTechnicalMode={isTechnicalMode}
      />
    </div>
  );
}
