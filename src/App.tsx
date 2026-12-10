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
  Terminal,
  ShieldCheck,
  FolderGit2,
  Zap,
  GraduationCap,
  Settings,
  Search
} from 'lucide-react';
import { CURRICULUM_STAGES } from './data/curriculum';
import { PREFLIGHT_STAGE } from './data/preflight';
import { STAGE9_MISSING_ESSENTIALS } from './data/stage9_mod23';
import { STAGE9_MODULE_24 } from './data/stage9_mod24';
import { STAGE9_MODULE_25 } from './data/stage9_mod25';
import { STAGE9_MODULE_26 } from './data/stage9_mod26';
import { STAGE10_WEB_WINDOWS_ADDONS } from './data/stage10_mod27';
import { STAGE10_MODULE_28 } from './data/stage10_mod28';
import { STAGE10_MODULE_29 } from './data/stage10_mod29';
import { STAGE11_CTF_EXTRA_SKILLS } from './data/stage11_mod30';
import { STAGE11_MODULE_31 } from './data/stage11_mod31';
import { STAGE11_MODULE_32 } from './data/stage11_mod32';
import { STAGE11_MODULE_33 } from './data/stage11_mod33';
import { GLOSSARY_TERMS } from './data/glossaryAndCheatsheet';
import { Lesson, ModuleItem, StageItem } from './types/academy';
import { LessonView } from './components/LessonView';
import { GlobalDrawers } from './components/GlobalDrawers';
import { CodeAnalysisLab } from './components/CodeAnalysisLab';
import { CODE_ANALYSIS_CHALLENGES } from './data/codeAnalysisData';
import { ProjectsHub } from './components/ProjectsHub';
import { PORTFOLIO_PROJECTS } from './data/projectsData';
import { PracticeArena, FlashcardMasteryStatus } from './components/PracticeArena';
import { COMMAND_BUILDER_CHALLENGES } from './data/practiceData';
import { COMMAND_FLASHCARDS } from './data/flashcardsData';
import { ExamsAndMastery, SavedExamResult } from './components/ExamsAndMastery';
import { STAGE_CHECKPOINT_EXAMS } from './data/examsData';
import { SettingsModal } from './components/SettingsModal';
import { shouldShowBackupReminderDot } from './lib/backup';
import { GlobalSearch } from './components/GlobalSearch';

// Register Modules 24, 25, and 26 under Stage 9: Missing Essentials in order
if (!STAGE9_MISSING_ESSENTIALS.modules.some((m) => m.id === STAGE9_MODULE_24.id)) {
  STAGE9_MISSING_ESSENTIALS.modules.push(STAGE9_MODULE_24);
}
if (!STAGE9_MISSING_ESSENTIALS.modules.some((m) => m.id === STAGE9_MODULE_25.id)) {
  STAGE9_MISSING_ESSENTIALS.modules.push(STAGE9_MODULE_25);
}
if (!STAGE9_MISSING_ESSENTIALS.modules.some((m) => m.id === STAGE9_MODULE_26.id)) {
  STAGE9_MISSING_ESSENTIALS.modules.push(STAGE9_MODULE_26);
}

// Register Modules 28 and 29 under Stage 10: Web & Windows Add-ons in order
if (!STAGE10_WEB_WINDOWS_ADDONS.modules.some((m) => m.id === STAGE10_MODULE_28.id)) {
  STAGE10_WEB_WINDOWS_ADDONS.modules.push(STAGE10_MODULE_28);
}
if (!STAGE10_WEB_WINDOWS_ADDONS.modules.some((m) => m.id === STAGE10_MODULE_29.id)) {
  STAGE10_WEB_WINDOWS_ADDONS.modules.push(STAGE10_MODULE_29);
}

// Register Modules 31, 32, and 33 under Stage 11: CTF Extra Skills in order
if (!STAGE11_CTF_EXTRA_SKILLS.modules.some((m) => m.id === STAGE11_MODULE_31.id)) {
  STAGE11_CTF_EXTRA_SKILLS.modules.push(STAGE11_MODULE_31);
}
if (!STAGE11_CTF_EXTRA_SKILLS.modules.some((m) => m.id === STAGE11_MODULE_32.id)) {
  STAGE11_CTF_EXTRA_SKILLS.modules.push(STAGE11_MODULE_32);
}
if (!STAGE11_CTF_EXTRA_SKILLS.modules.some((m) => m.id === STAGE11_MODULE_33.id)) {
  STAGE11_CTF_EXTRA_SKILLS.modules.push(STAGE11_MODULE_33);
}

// Ensure Stage 9, Stage 10, and Stage 11 bonus modules are registered in the shared CURRICULUM_STAGES array read by Global Search
if (!CURRICULUM_STAGES.some((s) => s.id === STAGE9_MISSING_ESSENTIALS.id)) {
  CURRICULUM_STAGES.push(STAGE9_MISSING_ESSENTIALS);
}
if (!CURRICULUM_STAGES.some((s) => s.id === STAGE10_WEB_WINDOWS_ADDONS.id)) {
  CURRICULUM_STAGES.push(STAGE10_WEB_WINDOWS_ADDONS);
}
if (!CURRICULUM_STAGES.some((s) => s.id === STAGE11_CTF_EXTRA_SKILLS.id)) {
  CURRICULUM_STAGES.push(STAGE11_CTF_EXTRA_SKILLS);
}

// Strictly Stages 0–8 (Modules 1–22) for core progress %, Stage exams, and Certificate thresholds
const CORE_CURRICULUM_STAGES: StageItem[] = CURRICULUM_STAGES.filter(
  (stage) => stage.number >= 0 && stage.number <= 8
);

const STORAGE_KEYS = {
  COMPLETED_LESSONS: 'cyberforge_completed_lessons_v1',
  SOLVED_CODE_ANALYSIS: 'cyberforge_solved_code_analysis_v1',
  COMPLETED_PROJECT_MILESTONES: 'cyberforge_project_milestones_v1',
  PRACTICE_BEST_STREAK: 'cyberforge_practice_best_streak_v1',
  SOLVED_COMMAND_BUILDER: 'cyberforge_solved_cmd_builder_v1',
  FLASHCARD_MASTERY: 'cyberforge_flashcard_mastery_v1',
  EXAM_RESULTS: 'cyberforge_exam_results_v1',
  LEARNER_NAME: 'cyberforge_learner_name_v1',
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
  // Flatten all Stage 0–8 lessons (used strictly for Stage 0–8 progress % & exams)
  const allActiveLessons: Lesson[] = CORE_CURRICULUM_STAGES.flatMap((stage) =>
    stage.modules.flatMap((mod) => mod.lessons)
  );

  // Sidebar groups: Pre-Flight (Module 0) at top above Stage 0, Stages 0–8, and Stage 9 below Stage 8
  const sidebarStages: StageItem[] = [PREFLIGHT_STAGE, ...CURRICULUM_STAGES];
  const allNavigableLessons: Lesson[] = sidebarStages.flatMap((stage) =>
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
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<
    'curriculum' | 'code-analysis' | 'projects-hub' | 'practice-arena' | 'exams-mastery'
  >('curriculum');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    preflight: true,
    'stage-0': true,
    'stage-1': true,
    'stage-2': true,
    'stage-3': true,
    'stage-4': true,
    'stage-5': true,
    'stage-6': true,
    'stage-7': true,
    'stage-8': true,
    'stage-9': true,
    'stage-10': true,
    'stage-11': true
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

  const [solvedCodeSnippets, setSolvedCodeSnippets] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SOLVED_CODE_ANALYSIS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedProjectMilestones, setCompletedProjectMilestones] = useState<
    Record<string, boolean>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPLETED_PROJECT_MILESTONES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [bestQuizStreak, setBestQuizStreak] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRACTICE_BEST_STREAK);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [solvedBuilderIds, setSolvedBuilderIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SOLVED_COMMAND_BUILDER);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [flashcardStatus, setFlashcardStatus] = useState<
    Record<string, FlashcardMasteryStatus>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FLASHCARD_MASTERY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [examResults, setExamResults] = useState<Record<string, SavedExamResult>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EXAM_RESULTS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [learnerName, setLearnerName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LEARNER_NAME);
      return saved !== null ? saved : 'CyberForge Operator';
    } catch {
      return 'CyberForge Operator';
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
      localStorage.setItem(STORAGE_KEYS.SOLVED_CODE_ANALYSIS, JSON.stringify(solvedCodeSnippets));
    } catch {
      // ignore storage errors
    }
  }, [solvedCodeSnippets]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.COMPLETED_PROJECT_MILESTONES,
        JSON.stringify(completedProjectMilestones)
      );
    } catch {
      // ignore storage errors
    }
  }, [completedProjectMilestones]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRACTICE_BEST_STREAK, String(bestQuizStreak));
    } catch {
      // ignore storage errors
    }
  }, [bestQuizStreak]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SOLVED_COMMAND_BUILDER,
        JSON.stringify(solvedBuilderIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [solvedBuilderIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.FLASHCARD_MASTERY,
        JSON.stringify(flashcardStatus)
      );
    } catch {
      // ignore storage errors
    }
  }, [flashcardStatus]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_RESULTS, JSON.stringify(examResults));
    } catch {
      // ignore storage errors
    }
  }, [examResults]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LEARNER_NAME, learnerName);
    } catch {
      // ignore storage errors
    }
  }, [learnerName]);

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

  const handleSolveCodeSnippet = (snippetId: string, xpReward: number) => {
    if (!solvedCodeSnippets[snippetId]) {
      setSolvedCodeSnippets((prev) => ({ ...prev, [snippetId]: true }));
      setTotalXp((prev) => prev + xpReward);
    }
  };

  const handleToggleProjectMilestone = (milestoneId: string, xpReward: number) => {
    setCompletedProjectMilestones((prev) => {
      const wasDone = !!prev[milestoneId];
      const nextState = { ...prev, [milestoneId]: !wasDone };
      setTotalXp((currXp) => (wasDone ? Math.max(0, currXp - xpReward) : currXp + xpReward));
      return nextState;
    });
  };

  const handleUpdateBestStreak = (newStreak: number) => {
    setBestQuizStreak((prev) => Math.max(prev, newStreak));
  };

  const handleSolveBuilderChallenge = (challengeId: string, xpReward: number) => {
    if (!solvedBuilderIds[challengeId]) {
      setSolvedBuilderIds((prev) => ({ ...prev, [challengeId]: true }));
      setTotalXp((prev) => prev + xpReward);
    }
  };

  const handleAwardQuizXp = (xp: number) => {
    setTotalXp((prev) => prev + xp);
  };

  const handleMarkFlashcard = (cardId: string, status: FlashcardMasteryStatus) => {
    setFlashcardStatus((prev) => {
      const wasMastered = prev[cardId] === 'mastered';
      if (!wasMastered && status === 'mastered') {
        setTotalXp((curr) => curr + 15);
      }
      return { ...prev, [cardId]: status };
    });
  };

  const handleResetFlashcards = () => {
    setFlashcardStatus({});
  };

  const handleRecordExamResult = (
    examId: string,
    score: number,
    totalQuestions: number,
    passed: boolean,
    xpReward: number
  ) => {
    const pct = Math.round((score / totalQuestions) * 100);
    setExamResults((prev) => {
      const existing = prev[examId];
      const wasPassedBefore = !!existing?.passed;
      if (!wasPassedBefore && passed) {
        setTotalXp((curr) => curr + xpReward);
      }
      const nextBestScore = existing ? Math.max(existing.bestScore, score) : score;
      const nextBestPercent = existing ? Math.max(existing.bestPercent, pct) : pct;
      return {
        ...prev,
        [examId]: {
          examId,
          bestScore: nextBestScore,
          totalQuestions,
          bestPercent: nextBestPercent,
          passed: wasPassedBefore || passed,
          attempts: (existing?.attempts || 0) + 1,
          lastCompletedAt: new Date().toISOString()
        }
      };
    });
  };

  const handleJumpToModuleLesson = (moduleNumber: number) => {
    const allModules = sidebarStages.flatMap((s) => s.modules);
    const targetMod = allModules.find((m) => m.number === moduleNumber);
    if (targetMod && targetMod.lessons[0]) {
      setPreviewLockedModule(null);
      setSelectedLessonId(targetMod.lessons[0].id);
      setActiveWorkspaceTab('curriculum');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const solvedCodeCount = CODE_ANALYSIS_CHALLENGES.filter(
    (c) => !!solvedCodeSnippets[c.id]
  ).length;

  const allProjectMilestones = PORTFOLIO_PROJECTS.flatMap((p) => p.milestones);
  const completedMilestoneCount = allProjectMilestones.filter(
    (m) => !!completedProjectMilestones[m.id]
  ).length;

  const solvedBuilderCount = COMMAND_BUILDER_CHALLENGES.filter(
    (c) => !!solvedBuilderIds[c.id]
  ).length;

  const masteredFlashcardCount = COMMAND_FLASHCARDS.filter(
    (c) => flashcardStatus[c.id] === 'mastered'
  ).length;

  const passedCheckpointExamsCount = STAGE_CHECKPOINT_EXAMS.filter(
    (e) => !!examResults[e.id]?.passed
  ).length;

  const handleAppendScratchpad = (note: string) => {
    setScratchpadText((prev) => `${prev.trim()}\n\n${note}`);
    setActiveDrawer('scratchpad');
  };

  const currentLessonIndex = allNavigableLessons.findIndex((l) => l.id === selectedLessonId);
  const currentLesson =
    allNavigableLessons[currentLessonIndex] || allActiveLessons[0];
  const hasNextLesson =
    currentLessonIndex >= 0 && currentLessonIndex < allNavigableLessons.length - 1;

  // Stage 0–8 progress percentage remains strictly calculated from Stages 0–8 (allActiveLessons)
  const completedCount = allActiveLessons.filter((l) => completedLessons[l.id]).length;
  const progressPercent = Math.round((completedCount / allActiveLessons.length) * 100);

  const handleJumpToNextUnsolved = () => {
    setPreviewLockedModule(null);
    const nextUnsolved = allActiveLessons.find((l) => !completedLessons[l.id]);
    if (nextUnsolved) {
      setSelectedLessonId(nextUnsolved.id);
    } else if (hasNextLesson) {
      setSelectedLessonId(allNavigableLessons[currentLessonIndex + 1].id);
    } else {
      setSelectedLessonId(allActiveLessons[0].id);
    }
  };

  const selectedQuickGlossary =
    GLOSSARY_TERMS.find((g) => g.term === quickTerm) || GLOSSARY_TERMS[0];

  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [, setLastBackupStamp] = useState<string>('');

  const hasSavedProgress =
    totalXp > 0 ||
    completedCount > 0 ||
    solvedCodeCount > 0 ||
    completedMilestoneCount > 0 ||
    solvedBuilderCount > 0 ||
    masteredFlashcardCount > 0 ||
    bestQuizStreak > 0 ||
    Object.keys(examResults).length > 0;

  const showBackupDot = shouldShowBackupReminderDot(hasSavedProgress);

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

        {/* Zone 3: Search trigger + Settings gear button + 1 primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-emerald-400 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Open Global Search (Ctrl+K)"
            title="Search Lessons, Glossary & Cheat Sheet (Ctrl/Cmd+K or /)"
          >
            <Search className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-800 rounded">
              Ctrl+K
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="relative p-2 text-slate-300 hover:text-emerald-400 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Open Settings and Progress Backup"
            title={
              showBackupDot
                ? 'Settings & Backup (Reminder: Export a progress backup)'
                : 'Settings & Backup'
            }
          >
            <Settings className="w-4 h-4" />
            {showBackupDot && (
              <span
                className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-950"
                aria-label="Backup needed indicator"
              />
            )}
          </button>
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
                  Academy Progress (Stages 0–8)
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
                <span>Rank: {totalXp >= 10500 ? 'CyberForge Arena Legend' : totalXp >= 9500 ? 'CyberForge Master Builder' : totalXp >= 8500 ? 'Purple Team Grandmaster' : totalXp >= 7500 ? 'AppSec & CTF Grandmaster' : totalXp >= 6800 ? 'Cyber Toolsmith & Architect' : totalXp >= 6000 ? 'Linux & CTF Architect' : totalXp >= 5000 ? 'CTF Ready Grandmaster' : totalXp >= 4000 ? 'Root Escalator' : totalXp >= 3500 ? 'Foothold Architect' : totalXp >= 3000 ? 'Reverse Shell Handler' : totalXp >= 2600 ? 'Web Exploit Hunter' : totalXp >= 2200 ? 'Mini-Box Conqueror' : totalXp >= 1800 ? 'Recon Specialist' : totalXp >= 1200 ? 'Linux Power User' : totalXp >= 900 ? 'Pipeline Architect' : totalXp >= 600 ? 'File Detective' : totalXp >= 300 ? 'CTF Operator' : 'Zero-Assumption Cadet'}</span>
                <span className="font-mono text-slate-300">{totalXp} / 11700 XP</span>
              </div>
            </div>

            {/* Top-Level Sidebar Tab Switcher: Roadmap vs. Code Analysis Lab vs. Projects Hub vs. Practice Arena */}
            <div className="p-2.5 border-b border-slate-800 bg-slate-950/90 space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-1">
                Top-Level Academy Modes
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveWorkspaceTab('curriculum')}
                  className={`p-2 rounded-lg text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                    activeWorkspaceTab === 'curriculum'
                      ? 'bg-emerald-950/70 border-emerald-500 text-slate-100'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-[10px] font-mono text-emerald-400">
                      {completedCount}/{allActiveLessons.length}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold mt-1 leading-tight">
                    Stages 0–8 Roadmap
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveWorkspaceTab('code-analysis')}
                  className={`p-2 rounded-lg text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                    activeWorkspaceTab === 'code-analysis'
                      ? 'bg-emerald-950/70 border-emerald-500 text-slate-100'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="text-[10px] font-mono text-cyan-300">
                      {solvedCodeCount}/{CODE_ANALYSIS_CHALLENGES.length}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold mt-1 leading-tight">
                    Code Analysis Lab
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveWorkspaceTab('projects-hub')}
                  className={`p-2 rounded-lg text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                    activeWorkspaceTab === 'projects-hub'
                      ? 'bg-emerald-950/70 border-emerald-500 text-slate-100'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <FolderGit2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="text-[10px] font-mono text-amber-300">
                      {completedMilestoneCount}/{allProjectMilestones.length}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold mt-1 leading-tight">
                    Projects Hub
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveWorkspaceTab('practice-arena')}
                  className={`p-2 rounded-lg text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                    activeWorkspaceTab === 'practice-arena'
                      ? 'bg-emerald-950/70 border-emerald-500 text-slate-100'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <Zap className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="text-[10px] font-mono text-purple-300">
                      {solvedBuilderCount}/20 · {masteredFlashcardCount}/54
                    </span>
                  </div>
                  <div className="text-[11px] font-bold mt-1 leading-tight">
                    Practice Arena
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveWorkspaceTab('exams-mastery')}
                  className={`col-span-2 p-2.5 rounded-lg text-left border transition-colors cursor-pointer flex items-center justify-between ${
                    activeWorkspaceTab === 'exams-mastery'
                      ? 'bg-emerald-950/70 border-emerald-500 text-slate-100'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-[11px] font-bold leading-tight">
                      Exams &amp; Mastery (Stage Exams · 40-Q Simulator · Certificate)
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 shrink-0">
                    {passedCheckpointExamsCount}/{STAGE_CHECKPOINT_EXAMS.length} Passed
                  </span>
                </button>
              </div>
            </div>

            {/* Pre-Flight + Stages 0–8 Accordion List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {sidebarStages.map((stage) => {
                const isExpanded = !!expandedStages[stage.id];
                const isStageActive = stage.status === 'active';
                const isPreflight = stage.id === 'preflight';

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
                          {isPreflight
                            ? 'Pre-Flight · Always Unlocked'
                            : `Stage ${stage.number} · ${
                                isStageActive
                                  ? 'Active Foundation'
                                  : 'Ready to Unlock / Load Next'
                              }`}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                          {stage.title.replace(/^(Stage \d+|Pre-Flight):\s*/, '')}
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
                            activeWorkspaceTab === 'curriculum' &&
                            ((!previewLockedModule &&
                              firstLesson &&
                              firstLesson.id === selectedLessonId) ||
                              previewLockedModule?.module.id === mod.id);

                          return (
                            <button
                              key={mod.id}
                              type="button"
                              onClick={() => {
                                setActiveWorkspaceTab('curriculum');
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
          {activeWorkspaceTab === 'exams-mastery' ? (
            <ExamsAndMastery
              stages={CORE_CURRICULUM_STAGES}
              completedLessons={completedLessons}
              totalXp={totalXp}
              bestQuizStreak={bestQuizStreak}
              solvedCodeCount={solvedCodeCount}
              totalCodeCount={CODE_ANALYSIS_CHALLENGES.length}
              completedMilestoneCount={completedMilestoneCount}
              totalMilestoneCount={allProjectMilestones.length}
              solvedBuilderCount={solvedBuilderCount}
              masteredFlashcardCount={masteredFlashcardCount}
              examResults={examResults}
              onRecordExamResult={handleRecordExamResult}
              learnerName={learnerName}
              onChangeLearnerName={setLearnerName}
              onJumpToModuleLesson={handleJumpToModuleLesson}
            />
          ) : activeWorkspaceTab === 'practice-arena' ? (
            <PracticeArena
              bestQuizStreak={bestQuizStreak}
              onUpdateBestStreak={handleUpdateBestStreak}
              solvedBuilderIds={solvedBuilderIds}
              onSolveBuilderChallenge={handleSolveBuilderChallenge}
              onAwardQuizXp={handleAwardQuizXp}
              flashcardStatus={flashcardStatus}
              onMarkFlashcard={handleMarkFlashcard}
              onResetFlashcards={handleResetFlashcards}
            />
          ) : activeWorkspaceTab === 'projects-hub' ? (
            <ProjectsHub
              completedMilestones={completedProjectMilestones}
              onToggleMilestone={handleToggleProjectMilestone}
              isTechnicalMode={isTechnicalMode}
              onToggleMode={setIsTechnicalMode}
              onSaveToScratchpad={handleAppendScratchpad}
            />
          ) : activeWorkspaceTab === 'code-analysis' ? (
            <CodeAnalysisLab
              solvedSnippets={solvedCodeSnippets}
              onSolveSnippet={handleSolveCodeSnippet}
              isTechnicalMode={isTechnicalMode}
              onToggleMode={setIsTechnicalMode}
              onSaveToScratchpad={handleAppendScratchpad}
            />
          ) : previewLockedModule ? (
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
                  setSelectedLessonId(allNavigableLessons[currentLessonIndex + 1].id);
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

      {/* Settings & Progress Backup Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        learnerName={learnerName}
        onChangeLearnerName={setLearnerName}
        onBackupExported={(iso) => setLastBackupStamp(iso)}
      />

      {/* Global Search Modal (Ctrl/Cmd+K or /) */}
      <GlobalSearch
        isOpen={searchOpen}
        onOpen={() => setSearchOpen(true)}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={(moduleNumber, lessonId) => {
          if (moduleNumber !== undefined) {
            handleJumpToModuleLesson(moduleNumber);
          } else if (lessonId) {
            setPreviewLockedModule(null);
            setSelectedLessonId(lessonId);
            setActiveWorkspaceTab('curriculum');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onOpenDrawer={(drawer) => setActiveDrawer(drawer)}
      />
    </div>
  );
}
