import React, { useState, useEffect } from 'react';
import {
  Lightbulb,
  Workflow,
  TerminalSquare,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  MousePointerClick,
  FolderTree,
  DoorOpen,
  Globe,
  Star
} from 'lucide-react';
import { Lesson, CommandToken } from '../types/academy';
import { InteractiveTerminal } from './InteractiveTerminal';
import { PermissionDecoder } from './PermissionDecoder';
import { WebFlawPlayground } from './WebFlawPlayground';
import { CodeExplorer } from './CodeExplorer';
import { LogViewerLab } from './LogViewerLab';
import {
  CTF_5_PHASE_CHECKLIST,
  STUCK_DECISION_TREE,
  RECOMMENDED_THM_ROADMAP
} from '../data/stage5_finale';
import { useBookmarks } from '../lib/bookmarks';
import { getThmRoom } from '../data/thmRooms';
import { ThmRoomCard } from './ThmRoomCard';

interface LessonViewProps {
  lesson: Lesson;
  isTechnicalMode: boolean;
  onToggleMode: (technical: boolean) => void;
  isCompleted: boolean;
  onCompleteLesson: (lessonId: string, xp: number) => void;
  onNextLesson: () => void;
  hasNextLesson: boolean;
  onSaveToScratchpad: (note: string) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  isTechnicalMode,
  onToggleMode,
  isCompleted,
  onCompleteLesson,
  onNextLesson,
  hasNextLesson,
  onSaveToScratchpad
}) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const lessonBookmarked = isBookmarked(lesson.id);

  // Interactive Visual Mental Model state
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Interactive Custom Visual Sandbox controls per lesson type
  const [selectedFolderNode, setSelectedFolderNode] = useState<'root' | 'home' | 'etc' | 'var'>('home');
  const [showDotFilesVisual, setShowDotFilesVisual] = useState<boolean>(false);
  const [protocolCompare, setProtocolCompare] = useState<'tcp' | 'udp'>('tcp');
  const [activeHttpCode, setActiveHttpCode] = useState<200 | 301 | 403 | 404 | 500>(200);

  // Click-to-Decode Commands state
  const [activeCommandLevelIdx, setActiveCommandLevelIdx] = useState<number>(0);
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number>(0);

  // Annotated Terminal Output Examples tab state
  const [activeAnnotatedIdx, setActiveAnnotatedIdx] = useState<number>(0);

  // Quiz state (supports 1 or 4+ questions)
  const quizList = lesson.quizQuestions && lesson.quizQuestions.length > 0
    ? lesson.quizQuestions
    : [lesson.quizQuestion];
  const [multiQuizAnswers, setMultiQuizAnswers] = useState<Record<number, number>>({});

  // Module 14 interactive Battle Plan state
  const [checkedPhases, setCheckedPhases] = useState<Record<string, boolean>>({
    'phase-1-recon': true
  });
  const [selectedStuckId, setSelectedStuckId] = useState<string>(
    STUCK_DECISION_TREE[0]?.id || 'stuck-1'
  );

  useEffect(() => {
    setActiveStepIdx(0);
    setActiveCommandLevelIdx(0);
    setSelectedTokenIdx(0);
    setActiveAnnotatedIdx(0);
    if (isCompleted) {
      const initialCorrect: Record<number, number> = {};
      quizList.forEach((q, idx) => {
        initialCorrect[idx] = q.correctIndex;
      });
      setMultiQuizAnswers(initialCorrect);
    } else {
      setMultiQuizAnswers({});
    }
  }, [lesson.id, isCompleted]);

  const currentStep = lesson.visualModel.steps[activeStepIdx] || lesson.visualModel.steps[0];
  const currentCommand = lesson.commands[activeCommandLevelIdx] || lesson.commands[0];
  const currentToken: CommandToken | undefined =
    currentCommand.tokens[selectedTokenIdx] || currentCommand.tokens[0];

  const tokenRoleColor = (role: CommandToken['role']) => {
    switch (role) {
      case 'command':
        return 'text-emerald-300 border-emerald-500/50 bg-emerald-950/50 hover:bg-emerald-900/60';
      case 'flag':
        return 'text-cyan-300 border-cyan-500/50 bg-cyan-950/50 hover:bg-cyan-900/60';
      case 'argument':
        return 'text-amber-300 border-amber-500/50 bg-amber-950/50 hover:bg-amber-900/60';
      case 'operator':
        return 'text-purple-300 border-purple-500/50 bg-purple-950/50 hover:bg-purple-900/60';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Lesson Top Banner + Simple/Technical Mode Toggle */}
      <div className="border-b border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-semibold">Lesson {lesson.number}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.estimatedMinutes} min interactive lab</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{lesson.xp} XP Reward</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-medium inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                </span>
              </>
            )}
          </div>
          <div className="flex items-start gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
              {lesson.title}
            </h1>
            <button
              type="button"
              onClick={() => toggleBookmark(lesson.id, lesson.title)}
              title="Bookmark this lesson"
              aria-label="Bookmark this lesson"
              aria-pressed={lessonBookmarked}
              className={`mt-1 p-2 rounded-lg border transition-colors cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                lessonBookmarked
                  ? 'bg-amber-950/60 border-amber-500/70 text-amber-400 hover:bg-amber-950'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-300 hover:border-slate-700'
              }`}
            >
              <Star
                className={`w-4 h-4 ${
                  lessonBookmarked ? 'fill-amber-400 text-amber-400' : ''
                }`}
              />
            </button>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl">
            {lesson.subtitle}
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
              Technical Mode (OS & Packets)
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PART 1: THE 10-SECOND PICTURE (EVERYDAY ANALOGY)
      ===================================================================== */}
      <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-400 mb-1">
              01. The 10-Second Picture · Everyday Analogy
            </div>
            <h2 className="text-xl font-semibold text-slate-100">
              {lesson.analogy.objectTitle}
            </h2>
          </div>
          <Lightbulb className="w-6 h-6 text-emerald-400 shrink-0" />
        </div>

        <p className="text-sm sm:text-base text-slate-200 leading-relaxed bg-slate-950/80 border border-slate-800/80 rounded-lg p-4">
          {isTechnicalMode ? lesson.analogy.technicalStory : lesson.analogy.simpleStory}
        </p>

        {/* Zero-Assumption Jargon Decoder Table */}
        <div>
          <div className="text-xs font-medium text-slate-400 mb-2.5">
            Plain-English Translation Table (Every Technical Term Explained Immediately):
          </div>
          <div className="overflow-x-auto border border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/90 text-slate-400">
                  <th className="py-2.5 px-4 font-medium">Everyday Object</th>
                  <th className="py-2.5 px-4 font-medium">Cybersecurity Term</th>
                  <th className="py-2.5 px-4 font-medium">What It Actually Means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {lesson.analogy.mappings.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/80">
                    <td className="py-3 px-4 text-slate-300 font-medium">{item.realWorld}</td>
                    <td className="py-3 px-4 font-mono text-emerald-300 font-semibold">{item.cyberTerm}</td>
                    <td className="py-3 px-4 text-slate-300 leading-relaxed">{item.plainMeaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DEDICATED CYBER–LINUX BRIDGE CALLOUT (WHEN PRESENT)
      ===================================================================== */}
      {lesson.cyberLinuxBridge && (
        <section className="border border-cyan-800/60 bg-slate-900/70 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-cyan-400 mb-1">
                Cyber–Linux Bridge · Red Team (Attacker) & Blue Team (Defender) Perspective
              </div>
              <h2 className="text-xl font-semibold text-slate-100">
                {lesson.cyberLinuxBridge.title}
              </h2>
            </div>
            <ShieldAlert className="w-6 h-6 text-cyan-400 shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed bg-slate-950/90 border border-slate-800 rounded-lg p-4">
            {isTechnicalMode
              ? lesson.cyberLinuxBridge.whyItMattersTechnical
              : lesson.cyberLinuxBridge.whyItMattersSimple}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {lesson.cyberLinuxBridge.topTargets.map((t, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-emerald-300">
                    {t.artifact}
                  </span>
                  <code className="text-xs font-mono text-cyan-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {t.locationExample}
                  </code>
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <span className="font-semibold text-amber-400 mr-1">Why Hackers Hunt It:</span>
                  {t.hackerUse}
                </div>
                <div className="text-xs text-slate-400 leading-relaxed">
                  <span className="font-semibold text-cyan-400 mr-1">How Defenders Lock It Down:</span>
                  {t.defenderFix}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          OWASP TOP 5 DEEP DIVE: SIDE-BY-SIDE VULNERABLE VS. SECURE FIXED CODE
      ===================================================================== */}
      {lesson.owaspVulnerabilities && lesson.owaspVulnerabilities.length > 0 && (
        <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="text-xs font-semibold text-emerald-400 mb-1">
                OWASP Top 5 for CTFs · Side-by-Side Vulnerable vs. Secure Fixed Code
              </div>
              <h2 className="text-xl font-semibold text-slate-100">
                Why the Code Breaks, How It Connects to Linux, & How to Fix It
              </h2>
            </div>
            <TerminalSquare className="w-6 h-6 text-emerald-400 shrink-0" />
          </div>

          <div className="space-y-8">
            {lesson.owaspVulnerabilities.map((vuln) => (
              <div
                key={vuln.id}
                className="border border-slate-800 bg-slate-950/90 rounded-xl p-5 space-y-5"
              >
                {/* Header: Name, Badge & Language */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                  <div>
                    <div className="text-xs font-mono text-cyan-400 mb-0.5">
                      {vuln.badge}
                    </div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {vuln.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 text-xs font-mono bg-slate-900 border border-slate-800 rounded text-slate-300">
                      Language: {vuln.language}
                    </span>
                    <code className="px-2.5 py-1 text-xs font-mono bg-amber-950/50 border border-amber-700/50 rounded text-amber-300">
                      CTF Input: {vuln.ctfPayloadExample}
                    </code>
                  </div>
                </div>

                {/* 1. Everyday Analogy (Simple Mode) / Technical Breakdown (Technical Mode) + Cyber-Linux Bridge */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 p-4 rounded-lg bg-slate-900/70 border border-slate-800 space-y-1.5">
                    <div className="text-xs font-semibold text-emerald-400">
                      {isTechnicalMode
                        ? 'Technical Breakdown (How It Works Under the Hood)'
                        : 'Everyday Analogy (Zero-Jargon Picture)'}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isTechnicalMode ? vuln.technicalBreakdown : vuln.simpleAnalogy}
                    </p>
                  </div>
                  <div className="lg:col-span-5 p-4 rounded-lg bg-slate-900/70 border border-cyan-800/50 space-y-1.5">
                    <div className="text-xs font-semibold text-cyan-400">
                      Cyber–Linux Bridge (Connection to Linux Server)
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {vuln.cyberLinuxConnection}
                    </p>
                  </div>
                </div>

                {/* 2. Side-by-Side Vulnerable Code vs. Secure Fixed Code */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Left Column: Vulnerable Code */}
                  <div className="border border-amber-700/60 bg-slate-900/50 rounded-xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="px-4 py-2.5 bg-amber-950/60 border-b border-amber-800/60 flex items-center justify-between">
                        <span className="text-xs font-semibold text-amber-300">
                          Vulnerable Code (DO NOT USE)
                        </span>
                        <span className="text-xs font-mono text-amber-400">
                          {vuln.language}
                        </span>
                      </div>
                      <div className="p-3.5 font-mono text-xs space-y-1.5">
                        {vuln.vulnerableCode.map((line) => (
                          <div key={line.lineNumber} className="space-y-1">
                            <div
                              className={`px-2.5 py-1 rounded flex items-start gap-2.5 overflow-x-auto ${
                                line.highlight === 'danger'
                                  ? 'bg-amber-950/80 border border-amber-500/70 text-amber-200 font-semibold'
                                  : 'text-slate-300'
                              }`}
                            >
                              <span className="text-slate-500 select-none w-4 shrink-0">
                                {line.lineNumber}
                              </span>
                              <span className="whitespace-pre">{line.code}</span>
                            </div>
                            {line.explanation && (
                              <div className="ml-6 px-2.5 py-1.5 rounded bg-amber-950/40 border-l-2 border-amber-400 text-xs font-sans text-amber-200 leading-relaxed">
                                {line.explanation}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-3.5 bg-slate-950/80 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <span className="font-semibold text-amber-400 mr-1.5">
                        Why This Code Breaks:
                      </span>
                      {vuln.whyItBreaks}
                    </div>
                  </div>

                  {/* Right Column: Secure Fixed Code */}
                  <div className="border border-emerald-700/60 bg-slate-900/50 rounded-xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="px-4 py-2.5 bg-emerald-950/60 border-b border-emerald-800/60 flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-300">
                          Secure Fixed Code (DEFENDER FIX)
                        </span>
                        <span className="text-xs font-mono text-emerald-400">
                          {vuln.language}
                        </span>
                      </div>
                      <div className="p-3.5 font-mono text-xs space-y-1.5">
                        {vuln.secureFixedCode.map((line) => (
                          <div key={line.lineNumber} className="space-y-1">
                            <div
                              className={`px-2.5 py-1 rounded flex items-start gap-2.5 overflow-x-auto ${
                                line.highlight === 'safe'
                                  ? 'bg-emerald-950/80 border border-emerald-500/70 text-emerald-200 font-semibold'
                                  : 'text-slate-300'
                              }`}
                            >
                              <span className="text-slate-500 select-none w-4 shrink-0">
                                {line.lineNumber}
                              </span>
                              <span className="whitespace-pre">{line.code}</span>
                            </div>
                            {line.explanation && (
                              <div className="ml-6 px-2.5 py-1.5 rounded bg-emerald-950/40 border-l-2 border-emerald-400 text-xs font-sans text-emerald-200 leading-relaxed">
                                {line.explanation}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-3.5 bg-slate-950/80 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <span className="font-semibold text-emerald-400 mr-1.5">
                        How the Fix Stops It:
                      </span>
                      {vuln.howTheFixStopsIt}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          PART 2: VISUAL MENTAL MODEL (INTERACTIVE DIAGRAM & SIMULATOR)
      ===================================================================== */}
      <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-cyan-400 mb-1">
              02. Interactive Visual Mental Model · Step-by-Step Flow
            </div>
            <h2 className="text-xl font-semibold text-slate-100">
              {lesson.visualModel.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {isTechnicalMode
                ? lesson.visualModel.subtitleTechnical
                : lesson.visualModel.subtitleSimple}
            </p>
          </div>
          <Workflow className="w-6 h-6 text-cyan-400 shrink-0" />
        </div>

        {/* Two-Zone Interactive Sandbox: Flow Step Selector + Live Packet/Tree Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Zone: Step Selector Cards */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {lesson.visualModel.steps.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 border-cyan-500 text-slate-100'
                      : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-mono text-cyan-400 mb-0.5">
                    {step.actor}
                  </div>
                  <div className="text-sm font-semibold">{step.label}</div>
                </button>
              );
            })}
          </div>

          {/* Right Zone: Active Visual Diagram & Interactive Mini-Simulator */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  ACTIVE STAGE: {currentStep.label}
                </span>
                <span className="text-xs text-slate-500">
                  Step {activeStepIdx + 1} of {lesson.visualModel.steps.length}
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">
                {isTechnicalMode ? currentStep.technicalDesc : currentStep.simpleDesc}
              </p>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3.5 font-mono text-xs text-cyan-200 whitespace-pre-wrap leading-relaxed">
                {currentStep.packetOrCommandPreview}
              </div>
            </div>

            {/* Domain-Specific Interactive Visual Widget based on visualModel.type */}
            {lesson.visualModel.type === 'folder-tree' && (
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300 inline-flex items-center gap-1.5">
                    <FolderTree className="w-4 h-4 text-emerald-400" />
                    Interactive Linux Folder Tree Explorer (Click a branch):
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowDotFilesVisual((v) => !v)}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      showDotFilesVisual
                        ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    {showDotFilesVisual ? 'ls -la (Dot-Files Visible)' : 'Plain ls (Dot-Files Hidden)'}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'root', label: '/ (Master Root)', path: '/' },
                      { id: 'home', label: '/home/cadet', path: '/home/cadet' },
                      { id: 'etc', label: '/etc (Configs)', path: '/etc' },
                      { id: 'var', label: '/var/www (Web)', path: '/var/www' }
                    ] as const
                  ).map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedFolderNode(node.id)}
                      className={`p-2 rounded border text-xs font-mono text-center transition-colors cursor-pointer ${
                        selectedFolderNode === node.id
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 font-mono">
                  {selectedFolderNode === 'root' &&
                    'pwd -> /\nPlain Meaning: The top trunk of the tree. Every drive and folder lives inside "/" instead of Windows C:\\.'}
                  {selectedFolderNode === 'home' &&
                    `pwd -> /home/cadet\nFiles visible right now: welcome.txt, mission_brief/${
                      showDotFilesVisual ? ', .secret_note (REVEALED by -la!)' : ' (1 hidden dot-file invisible! Click button above to run ls -la)'
                    }`}
                  {selectedFolderNode === 'etc' &&
                    'pwd -> /etc\nPlain Meaning: Holds system settings files like /etc/passwd (list of user accounts) and /etc/hosts.'}
                  {selectedFolderNode === 'var' &&
                    'pwd -> /var/www\nPlain Meaning: Holds website files and system logs (/var/log) that change while the server runs.'}
                </div>
              </div>
            )}

            {lesson.visualModel.type === 'network-doors' && (
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300 inline-flex items-center gap-1.5">
                    <DoorOpen className="w-4 h-4 text-cyan-400" />
                    Interactive Protocol Simulator: Phone Call (TCP) vs Postcard (UDP)
                  </span>
                  <div className="inline-flex gap-1 bg-slate-900 p-1 rounded border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setProtocolCompare('tcp')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap shrink-0 ${
                        protocolCompare === 'tcp'
                          ? 'bg-cyan-600 text-slate-950'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      TCP (Phone Call)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProtocolCompare('udp')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap shrink-0 ${
                        protocolCompare === 'udp'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      UDP (Postcard)
                    </button>
                  </div>
                </div>

                {protocolCompare === 'tcp' ? (
                  <div className="p-3 rounded-lg bg-slate-900/90 border border-cyan-800/50 text-xs space-y-1.5">
                    <div className="font-semibold text-cyan-300">
                      TCP 3-Way Handshake (Used by Door 22 SSH, Door 80 HTTP, Door 443 HTTPS):
                    </div>
                    <div className="font-mono text-slate-300">
                      Step 1 [SYN]: You knock on Door 80: &quot;Are you open?&quot; → Step 2 [SYN-ACK]: Server answers: &quot;Yes, Door 80 is OPEN!&quot; → Step 3 [ACK]: Connection locked in!
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-slate-900/90 border border-amber-800/50 text-xs space-y-1.5">
                    <div className="font-semibold text-amber-300">
                      UDP Fire-and-Forget Postcard (Used by Door 53 DNS Phonebook, Live Video & Gaming):
                    </div>
                    <div className="font-mono text-slate-300">
                      No handshake! Your computer tosses the packet at the door and walks away. Fast, but if a packet drops, nobody asks for a repeat.
                    </div>
                  </div>
                )}
              </div>
            )}

            {lesson.visualModel.type === 'ctf-vpn-bridge' && (
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300 inline-flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-emerald-400" />
                    Interactive HTTP Status Code Decoder (Click a code to test):
                  </span>
                  <div className="flex items-center gap-1.5">
                    {([200, 301, 403, 404, 500] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setActiveHttpCode(code)}
                        className={`px-2.5 py-1 text-xs font-mono font-semibold rounded border transition-colors cursor-pointer ${
                          activeHttpCode === code
                            ? 'bg-emerald-600 text-slate-950 border-emerald-400'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-200">
                  {activeHttpCode === 200 &&
                    'HTTP/1.1 200 OK — JACKPOT! The page or secret folder exists and sent its content back to you.'}
                  {activeHttpCode === 301 &&
                    'HTTP/1.1 301 Moved Permanently — REDIRECT! The server is bouncing you to another URL (like /login).'}
                  {activeHttpCode === 403 &&
                    'HTTP/1.1 403 Forbidden — SECRET DOOR EXISTS! You found a real folder (like /admin), but it requires an admin cookie or key.'}
                  {activeHttpCode === 404 &&
                    'HTTP/1.1 404 Not Found — EMPTY! Nothing exists at that URL spelling. Keep looking!'}
                  {activeHttpCode === 500 &&
                    'HTTP/1.1 500 Internal Server Error — CRASH! Your input broke the backend code—often a sign of an exploitable bug!'}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Module 6 Interactive Permission Decoder & Clickable Bash Script Walkthrough */}
        {lesson.moduleId === 'mod-6' && (
          <div className="pt-2">
            <PermissionDecoder isTechnicalMode={isTechnicalMode} />
          </div>
        )}

        {/* Module 10 Interactive Web Flaw Playground (Vulnerable vs. Patched Code Sandbox) */}
        {lesson.moduleId === 'mod-10' && (
          <div className="pt-2">
            <WebFlawPlayground isTechnicalMode={isTechnicalMode} />
          </div>
        )}

        {/* Stage 7 Reusable Line-by-Line Code Explorer (Modules 19 & 20) */}
        {lesson.codeExplorerScripts && lesson.codeExplorerScripts.length > 0 && (
          <div className="pt-2">
            <CodeExplorer
              scripts={lesson.codeExplorerScripts}
              isTechnicalMode={isTechnicalMode}
              onSaveToScratchpad={onSaveToScratchpad}
            />
          </div>
        )}

        {/* Stage 8 Interactive Simulated Log Viewer & Forensics Dissector (Modules 21 & 22) */}
        {(lesson.moduleId === 'mod-21' || lesson.moduleId === 'mod-22') && (
          <div className="pt-2">
            <LogViewerLab
              moduleId={lesson.moduleId}
              isTechnicalMode={isTechnicalMode}
              onSaveToScratchpad={onSaveToScratchpad}
            />
          </div>
        )}

        {/* Module 14 Interactive 5-Phase CTF Checklist, Stuck Decision Tree & TryHackMe Room Roadmap */}
        {lesson.moduleId === 'mod-14' && (
          <div className="pt-4 space-y-6 border-t border-slate-800">
            {/* 1. Interactive 5-Phase CTF Checklist */}
            <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="text-xs font-semibold text-emerald-400">
                    Interactive 5-Phase CTF Checklist (Click Any Phase to Check Off)
                  </div>
                  <h3 className="text-base font-bold text-slate-100">
                    Recon → Enum → Foothold → PrivEsc → Loot/Notes
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSaveToScratchpad(
                      [
                        '=== 5-PHASE CTF ROOM CHECKLIST ===',
                        '1. RECON:    nmap -sC -sV <IP>  |  nmap -Pn -p- <IP>',
                        '2. ENUM:     gobuster dir -u http://<IP> -w common.txt -x txt,bak,php',
                        '3. FOOTHOLD: curl leaked notes / crack MD5 with john -> ssh user@<IP> -> user.txt',
                        '4. PRIVESC:  sudo -l  |  find / -perm -u=s 2>/dev/null  |  cat /etc/crontab -> root.txt',
                        '5. LOOT:     Record all credentials & flags here!'
                      ].join('\n')
                    )
                  }
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Send 5-Phase Checklist to Scratchpad
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {CTF_5_PHASE_CHECKLIST.map((phase) => {
                  const isDone = !!checkedPhases[phase.id];
                  return (
                    <div
                      key={phase.id}
                      onClick={() =>
                        setCheckedPhases((prev) => ({
                          ...prev,
                          [phase.id]: !prev[phase.id]
                        }))
                      }
                      className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-950/30 border-emerald-600/60'
                          : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2
                            className={`w-5 h-5 shrink-0 ${
                              isDone ? 'text-emerald-400' : 'text-slate-600'
                            }`}
                          />
                          <span className="text-sm font-bold text-slate-100">
                            {phase.phaseName}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-emerald-400">
                          {isDone ? 'Checked Ready' : 'Click to Check'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3 pl-7">
                        {phase.goalSimple}
                      </p>
                      <div className="pl-7 grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 space-y-1">
                          <div className="text-xs font-sans font-semibold text-slate-400 mb-1">
                            Core Phase Commands:
                          </div>
                          {phase.commands.map((c, i) => (
                            <div key={i}>$ {c}</div>
                          ))}
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                          <div className="font-semibold text-amber-400 mb-1">
                            Questions to Ask Yourself:
                          </div>
                          {phase.questionsToAsk.map((q, i) => (
                            <div key={i}>• {q}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Interactive "What To Do When You Are Stuck" Decision-Tree Cards */}
            <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-5 space-y-4">
              <div>
                <div className="text-xs font-semibold text-cyan-400">
                  Interactive Beginner Troubleshooter · Click Any Blocker Below
                </div>
                <h3 className="text-base font-bold text-slate-100">
                  &ldquo;What To Do When You Are Stuck&rdquo; Decision Tree
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-5 flex flex-col gap-2">
                  {STUCK_DECISION_TREE.map((node) => {
                    const active = node.id === selectedStuckId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedStuckId(node.id)}
                        className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-cyan-950/60 border-cyan-500 text-slate-100'
                            : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-mono text-cyan-400 mb-0.5">
                          {node.badge}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold">
                          {node.symptom}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
                  {(() => {
                    const activeNode =
                      STUCK_DECISION_TREE.find((n) => n.id === selectedStuckId) ||
                      STUCK_DECISION_TREE[0];
                    return (
                      <>
                        <div className="space-y-3">
                          <div className="text-xs font-mono text-amber-400 font-semibold">
                            DIAGNOSIS FOR: {activeNode.symptom}
                          </div>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            <strong className="text-emerald-400">Why This Happens: </strong>
                            {activeNode.likelyCauseSimple}
                          </p>
                          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1.5">
                            <div className="text-xs font-sans font-semibold text-slate-400">
                              Exact Commands to Unstick Yourself:
                            </div>
                            {activeNode.exactFixCommands.map((cmd, idx) => (
                              <div key={idx}>$ {cmd}</div>
                            ))}
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-700/50 text-xs text-cyan-200">
                          <strong>Pro Tip: </strong>
                          {activeNode.proTip}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* 3. Recommended Free TryHackMe Room Order Mapped to Stages 0-5 */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
              <div>
                <div className="text-xs font-semibold text-amber-400">
                  Where to Practice Next · 100% Free Authorized Labs
                </div>
                <h3 className="text-base font-bold text-slate-100">
                  Recommended Free TryHackMe Room Order Mapped to Stages 0–5
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {RECOMMENDED_THM_ROADMAP.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-emerald-400 font-semibold">
                        {item.stageLabel}
                      </span>
                      <span className="px-2 py-0.5 text-xs bg-slate-950 border border-slate-800 rounded text-cyan-300">
                        {item.platform}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-100">
                      Room: {item.roomTitle}
                    </div>
                    <div className="text-xs font-mono text-slate-400">
                      Skills Used: {item.academySkills}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.whyStartHere}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          PART 3: CLICK-TO-DECODE COMMANDS & CODE (3 PROGRESSIVE LEVELS)
      ===================================================================== */}
      <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-400 mb-1">
              03. Click-to-Decode Commands · Baby Step → Real Usage → CTF Power Move
            </div>
            <h2 className="text-xl font-semibold text-slate-100">
              Click Any Piece of the Command Below to Decode It in Plain English
            </h2>
          </div>

          {/* 3 Progressive Level Tabs */}
          <div className="inline-flex p-1 bg-slate-950 border border-slate-800 rounded-lg self-start">
            {lesson.commands.map((cmdObj, idx) => (
              <button
                key={cmdObj.level}
                type="button"
                onClick={() => {
                  setActiveCommandLevelIdx(idx);
                  setSelectedTokenIdx(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCommandLevelIdx === idx
                    ? 'bg-emerald-600 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {idx + 1}. {cmdObj.level}
              </button>
            ))}
          </div>
        </div>

        {/* Active Command Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-emerald-400">
                Level {activeCommandLevelIdx + 1}: {currentCommand.level}
              </span>
              <h3 className="text-base font-semibold text-slate-100">
                {currentCommand.title}
              </h3>
            </div>
            <span className="text-xs text-slate-400 inline-flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
              Click each colored token below to inspect what it does
            </span>
          </div>

          {/* Clickable Command Tokens Bar */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-slate-500 select-none mr-1">$</span>
            {currentCommand.tokens.map((token, idx) => {
              const isSelected = idx === selectedTokenIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedTokenIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-sm font-medium border transition-all cursor-pointer ${tokenRoleColor(
                    token.role
                  )} ${isSelected ? 'ring-2 ring-white/80 scale-[1.02]' : 'opacity-85 hover:opacity-100'}`}
                >
                  {token.part}
                </button>
              );
            })}
          </div>

          {/* Token Explanation Panel */}
          {currentToken && (
            <div className="p-4 rounded-lg bg-slate-900/90 border border-cyan-500/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-cyan-300">
                  Selected Piece: &quot;{currentToken.part}&quot; ({currentToken.role.toUpperCase()})
                </span>
                <span className="text-slate-400">
                  Token {selectedTokenIdx + 1} of {currentCommand.tokens.length}
                </span>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">
                {isTechnicalMode ? currentToken.technicalMeaning : currentToken.simpleMeaning}
              </p>
            </div>
          )}

          {/* Summary + Sample Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-3.5 rounded-lg bg-slate-900/50 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <div className="text-xs font-semibold text-slate-400 mb-1">
                What the Full Command Accomplishes:
              </div>
              {isTechnicalMode ? currentCommand.summaryTechnical : currentCommand.summarySimple}
            </div>
            <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-xs text-slate-300">
              <div className="text-xs font-sans font-semibold text-slate-400 mb-1">
                Example Terminal Output:
              </div>
              <pre className="whitespace-pre-wrap text-emerald-300/90">{currentCommand.sampleOutput}</pre>
            </div>
          </div>
        </div>

        {/* Optional Annotated Terminal Output Examples (e.g. Module 4's 3 Annotated Examples) */}
        {lesson.annotatedOutputs && lesson.annotatedOutputs.length > 0 && (
          <div className="pt-3 border-t border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-cyan-400">
                  Line-by-Line Annotated Terminal Output Examples
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  How to Read Real Linux Output Like a Detective
                </h3>
              </div>
              <div className="inline-flex flex-wrap gap-1.5 bg-slate-950 p-1 border border-slate-800 rounded-lg">
                {lesson.annotatedOutputs.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setActiveAnnotatedIdx(idx)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeAnnotatedIdx === idx
                        ? 'bg-cyan-600 text-slate-950'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Example {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const activeExample =
                lesson.annotatedOutputs[activeAnnotatedIdx] || lesson.annotatedOutputs[0];
              return (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-100">
                        {activeExample.title}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isTechnicalMode
                          ? activeExample.contextTechnical
                          : activeExample.contextSimple}
                      </p>
                    </div>
                    <code className="text-xs font-mono text-emerald-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                      $ {activeExample.command}
                    </code>
                  </div>

                  <div className="space-y-2.5">
                    {activeExample.lines.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 rounded-lg bg-slate-900/70 border border-slate-800/90 items-center"
                      >
                        <div className="lg:col-span-6 font-mono text-xs text-emerald-300 bg-slate-950 p-2.5 rounded border border-slate-800/80 overflow-x-auto">
                          {row.line}
                        </div>
                        <div className="lg:col-span-6 text-xs sm:text-sm text-slate-200 leading-relaxed">
                          <span className="font-semibold text-cyan-400 mr-1.5">
                            What This Line Means:
                          </span>
                          {isTechnicalMode ? row.annotationTechnical : row.annotationSimple}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </section>

      {/* =====================================================================
          PART 4: TRYHACKME / HACK THE BOX BRIDGE
      ===================================================================== */}
      <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-amber-400 mb-1">
              04. TryHackMe & Hack The Box Bridge · Real CTF Room Playbook
            </div>
            <h2 className="text-xl font-semibold text-slate-100">
              Where You Will Use This: {lesson.ctfBridge.roomName}
            </h2>
          </div>
          <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-cyan-400">
              How It Shows Up in a Real Room
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isTechnicalMode ? lesson.ctfBridge.scenarioTechnical : lesson.ctfBridge.scenarioSimple}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400">
              Exact Clue to Look For
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {lesson.ctfBridge.clueToLookFor}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-amber-800/50 space-y-1.5">
            <div className="text-xs font-semibold text-amber-400">
              #1 Mistake Beginners Make
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {lesson.ctfBridge.numberOneMistake}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-950/90 border border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-4">
          <div>
            <span className="font-semibold text-emerald-400 mr-2">CTF Pro Tip:</span>
            {lesson.ctfBridge.proTip}
          </div>
          <button
            type="button"
            onClick={() =>
              onSaveToScratchpad(
                `[CTF Playbook - ${lesson.number}]\nClue: ${lesson.ctfBridge.clueToLookFor}\nCommand: ${lesson.commands[1]?.fullCommand || lesson.commands[0].fullCommand}`
              )
            }
            className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Save Playbook to Scratchpad
          </button>
        </div>
      </section>

      {/* =====================================================================
          PART 5: HANDS-ON MICRO-LAB + CONCEPT CHECK
      ===================================================================== */}
      <section className="space-y-6">
        {/* Module 15 Final Boss Boot-to-Root Dual-Flag Tracker & "CTF Ready" Graduation Badge */}
        {lesson.moduleId === 'mod-15' && (
          <div
            className={`p-6 rounded-xl border transition-all ${
              isCompleted
                ? 'bg-emerald-950/50 border-emerald-500'
                : 'bg-slate-900/80 border-amber-500/50'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-semibold text-amber-400">
                  {isCompleted
                    ? 'GRADUATION UNLOCKED · OFFICIAL CYBERFORGE ACADEMY CREDENTIAL'
                    : 'FINAL BOSS BOOT-TO-ROOT TRACKER · OPERATION ROOTFORGE (10.10.250.99)'}
                </div>
                <h3 className="text-xl font-bold text-slate-100">
                  {isCompleted
                    ? 'Badge Unlocked: CyberForge "CTF Ready" Operator!'
                    : 'Capture Both user.txt and root.txt in the Terminal Below to Unlock Your "CTF Ready" Badge'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isCompleted
                    ? 'You have conquered Operation RootForge from initial Nmap scan to full Root privilege escalation. You are officially ready to tackle live TryHackMe and Hack The Box machines!'
                    : 'Step 1: Find /forge-notes.txt via gobuster & curl -> Step 2: Log into ssh forgeuser@10.10.250.99 for user.txt -> Step 3: Escalate via sudo find . -exec /bin/sh \\; -quit and submit root.txt below!'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-1">
                  <div className="text-slate-400">Trophy #1 (Foothold):</div>
                  <div className="text-cyan-300 font-semibold">
                    user.txt: flag&#123;rootforge_user_foothold_15&#125;
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-emerald-700/60 text-xs font-mono space-y-1">
                  <div className="text-slate-400">Trophy #2 (Final Submit):</div>
                  <div className="text-emerald-300 font-semibold">
                    root.txt: {isCompleted ? 'flag{operation_rootforge_grandmaster_15}' : '(Escalate to root!)'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <InteractiveTerminal
          lab={lesson.lab}
          isTechnicalMode={isTechnicalMode}
          isCompleted={isCompleted}
          onCompleteLab={(_labId, xp) => onCompleteLesson(lesson.id, xp)}
          onSaveToScratchpad={onSaveToScratchpad}
        />

        {/* Quick Concept Verification Quiz (Supports 1 or 4 Questions) */}
        <div className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div>
              <div className="text-xs font-semibold text-cyan-400 mb-1">
                Quick Concept Check · {quizList.length} Verification {quizList.length === 1 ? 'Question' : 'Questions'}
              </div>
              <h3 className="text-lg font-semibold text-slate-100">
                Lock In What You Just Learned
              </h3>
            </div>
            <TerminalSquare className="w-5 h-5 text-cyan-400 shrink-0" />
          </div>

          <div className="space-y-6">
            {quizList.map((qItem, qIdx) => {
              const selectedAns = multiQuizAnswers[qIdx];
              const isAnswered = selectedAns !== undefined;

              return (
                <div
                  key={qIdx}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-3.5"
                >
                  <h4 className="text-sm sm:text-base font-semibold text-slate-100">
                    {qItem.question}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {qItem.options.map((option, oIdx) => {
                      const isChosen = selectedAns === oIdx;
                      const isRight = oIdx === qItem.correctIndex;
                      let btnStyle =
                        'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';
                      if (isAnswered && isRight) {
                        btnStyle =
                          'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                      } else if (isAnswered && isChosen && !isRight) {
                        btnStyle =
                          'bg-amber-950/60 border-amber-500 text-amber-200';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            setMultiQuizAnswers((prev) => ({
                              ...prev,
                              [qIdx]: oIdx
                            }))
                          }
                          className={`p-3 rounded-lg border text-left text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-mono font-semibold mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs sm:text-sm leading-relaxed ${
                        selectedAns === qItem.correctIndex
                          ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                          : 'bg-amber-950/40 border-amber-700/60 text-amber-200'
                      }`}
                    >
                      {qItem.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Continue to Next Module CTA */}
          <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
            <span className="text-xs text-slate-400">
              {isCompleted
                ? 'Module complete! Your progress and XP are saved automatically.'
                : 'Tip: Submit the lab flag above to earn full XP, or continue to the next module anytime.'}
            </span>
            {hasNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                className="px-4 py-2 text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Continue to Next Module
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {(() => {
        const thmRoom = getThmRoom(lesson.moduleId, lesson);
        return thmRoom ? <ThmRoomCard room={thmRoom} /> : null;
      })()}
    </div>
  );
};
