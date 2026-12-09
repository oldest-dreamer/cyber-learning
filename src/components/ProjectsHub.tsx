import React, { useState } from 'react';
import {
  FolderGit2,
  Clock,
  Award,
  CheckCircle2,
  SlidersHorizontal,
  Terminal,
  ShieldCheck,
  Workflow,
  FileCode2,
  NotebookPen,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/projectsData';

interface ProjectsHubProps {
  completedMilestones: Record<string, boolean>;
  onToggleMilestone: (milestoneId: string, xpReward: number) => void;
  isTechnicalMode: boolean;
  onToggleMode: (technical: boolean) => void;
  onSaveToScratchpad?: (note: string) => void;
}

export const ProjectsHub: React.FC<ProjectsHubProps> = ({
  completedMilestones,
  onToggleMilestone,
  isTechnicalMode,
  onToggleMode,
  onSaveToScratchpad
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    PORTFOLIO_PROJECTS[0].id
  );
  const [activeArchNodeIdx, setActiveArchNodeIdx] = useState<number>(0);
  const [copiedProjectId, setCopiedProjectId] = useState<string | null>(null);

  const activeProject: PortfolioProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ||
    PORTFOLIO_PROJECTS[0];

  const allMilestones = PORTFOLIO_PROJECTS.flatMap((p) => p.milestones);
  const totalCompletedMilestones = allMilestones.filter(
    (m) => !!completedMilestones[m.id]
  ).length;
  const totalEarnedProjectXp = allMilestones.reduce(
    (sum, m) => (completedMilestones[m.id] ? sum + m.xpReward : sum),
    0
  );
  const totalPossibleProjectXp = allMilestones.reduce(
    (sum, m) => sum + m.xpReward,
    0
  );

  const activeProjectDoneCount = activeProject.milestones.filter(
    (m) => !!completedMilestones[m.id]
  ).length;

  const difficultyBadgeStyle = (badge: PortfolioProject['difficultyBadge']) => {
    if (badge.startsWith('Beginner')) {
      return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60';
    }
    if (badge.includes('Blue Team')) {
      return 'bg-cyan-950/80 text-cyan-300 border-cyan-600/60';
    }
    if (badge.includes('Python')) {
      return 'bg-amber-950/80 text-amber-300 border-amber-600/60';
    }
    return 'bg-purple-950/80 text-purple-300 border-purple-600/60';
  };

  const handleCopyStarterToScratchpad = () => {
    if (!onSaveToScratchpad) return;
    onSaveToScratchpad(
      [
        `=== [Portfolio Project #${activeProject.number}: ${activeProject.title}] ===`,
        `File: ${activeProject.starterFilename} | Run: ${activeProject.howToRunLocally}`,
        ``,
        activeProject.starterCode
      ].join('\n')
    );
    setCopiedProjectId(activeProject.id);
    setTimeout(() => setCopiedProjectId(null), 2200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Banner + Simple/Technical Mode Toggle */}
      <div className="border-b border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
              <FolderGit2 className="w-3.5 h-3.5" />
              Hands-On Portfolio Projects Hub
            </span>
            <span aria-hidden="true">·</span>
            <span>4 Local Linux + Cybersecurity Builds</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-emerald-300">
              {totalCompletedMilestones}/{allMilestones.length} Milestones ({totalEarnedProjectXp} / {totalPossibleProjectXp} XP)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Build 4 Real Linux &amp; Cybersecurity Portfolio Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl">
            Turn everything you learned across Stages 0–8 into tangible projects you can run locally in a Virtual Machine and showcase on GitHub. Check off each milestone below as you build!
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
              Technical Mode (Architecture &amp; OS)
            </button>
          </div>
        </div>
      </div>

      {/* 4 Portfolio Project Selector Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PORTFOLIO_PROJECTS.map((project) => {
          const isSelected = project.id === activeProject.id;
          const doneCount = project.milestones.filter(
            (m) => !!completedMilestones[m.id]
          ).length;
          const isFullyDone = doneCount === project.milestones.length;
          const pct = Math.round((doneCount / project.milestones.length) * 100);

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                setSelectedProjectId(project.id);
                setActiveArchNodeIdx(0);
              }}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'bg-slate-950 border-emerald-500 text-slate-100 shadow-sm'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    PROJECT #{project.number}
                  </span>
                  {isFullyDone ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/60">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Completed
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      {project.estimatedTime}
                    </span>
                  )}
                </div>

                <div className="text-sm font-bold text-slate-100 leading-snug">
                  {project.title}
                </div>

                <div>
                  <span
                    className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${difficultyBadgeStyle(
                      project.difficultyBadge
                    )}`}
                  >
                    {project.difficultyBadge}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">
                    {doneCount}/{project.milestones.length} Milestones
                  </span>
                  <span className="text-emerald-400">+{project.totalXp} XP</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Active Project Workspace */}
      <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-8">
        {/* 1. Project Header, Badges & Portfolio Value */}
        <div className="space-y-4 border-b border-slate-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-mono font-bold bg-slate-950 text-emerald-400 border border-slate-800 rounded">
                Project #{activeProject.number} of 4
              </span>
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded border ${difficultyBadgeStyle(
                  activeProject.difficultyBadge
                )}`}
              >
                {activeProject.difficultyBadge}
              </span>
              <span className="px-2.5 py-1 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Est. Time: {activeProject.estimatedTime}
              </span>
              <span className="px-2.5 py-1 text-xs font-mono bg-emerald-950/60 text-emerald-300 border border-emerald-700/60 rounded inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                {activeProject.totalXp} XP Total
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-slate-100">
              {activeProject.title}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeProject.subtitle}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {isTechnicalMode
                ? 'Technical Engineering & Resume Value'
                : 'Why You Are Building This (Plain-English Picture)'}
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isTechnicalMode
                ? activeProject.portfolioValueTechnical
                : activeProject.portfolioValueSimple}
            </p>
          </div>
        </div>

        {/* 2. Linux + Cyber Skills Blended */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-800/50 space-y-3">
            <div className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-1.5">
              <Terminal className="w-4 h-4" />
              Linux Foundation Skills Used
            </div>
            <div className="flex flex-wrap gap-2">
              {activeProject.linuxSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono bg-slate-900 text-emerald-200 border border-slate-800 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-cyan-800/50 space-y-3">
            <div className="text-xs font-semibold text-cyan-400 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Cybersecurity Skills Blended
            </div>
            <div className="flex flex-wrap gap-2">
              {activeProject.cyberSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono bg-slate-900 text-cyan-200 border border-slate-800 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Visual Architecture Flow Card */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-cyan-400 inline-flex items-center gap-1.5">
                <Workflow className="w-4 h-4" />
                Visual Architecture Flow Card · Click Any Stage Node to Inspect
              </div>
              <h3 className="text-base font-bold text-slate-100 mt-0.5">
                {activeProject.architectureTitle}
              </h3>
            </div>
          </div>

          {/* 4 Connected Visual Architecture Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activeProject.architectureFlow.map((node, idx) => {
              const isNodeSelected = idx === activeArchNodeIdx;
              return (
                <button
                  key={node.stepNumber}
                  type="button"
                  onClick={() => setActiveArchNodeIdx(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isNodeSelected
                      ? 'bg-cyan-950/50 border-cyan-400 text-slate-100 shadow-sm'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-mono text-cyan-400 font-semibold">
                        STAGE 0{node.stepNumber}
                      </span>
                      {idx < activeProject.architectureFlow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 hidden lg:block" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-100">
                      {node.nodeTitle}
                    </div>
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-300">
                      {node.roleBadge}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 truncate pt-1 border-t border-slate-800/80">
                    {node.keyArtifact}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Architecture Node Detail Box */}
          {(() => {
            const activeNode =
              activeProject.architectureFlow[activeArchNodeIdx] ||
              activeProject.architectureFlow[0];
            return (
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-emerald-400 font-semibold">
                    ACTIVE ARCHITECTURE NODE: {activeNode.nodeTitle} ({activeNode.roleBadge})
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {isTechnicalMode ? activeNode.technicalDesc : activeNode.simpleDesc}
                  </p>
                </div>
                <code className="px-3 py-1.5 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded-lg shrink-0 self-start sm:self-center">
                  Artifact: {activeNode.keyArtifact}
                </code>
              </div>
            );
          })()}
        </div>

        {/* 4. Starter Commands & Code Blueprint */}
        <div className="border border-slate-800 bg-slate-950 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FileCode2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-100 font-mono">
                {activeProject.starterFilename}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                {activeProject.starterLanguage}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400">
                Run locally: <strong className="text-emerald-300">{activeProject.howToRunLocally}</strong>
              </span>
              {onSaveToScratchpad && (
                <button
                  type="button"
                  onClick={handleCopyStarterToScratchpad}
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedProjectId === activeProject.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved to CTF Scratchpad!
                    </>
                  ) : (
                    <>
                      <NotebookPen className="w-3.5 h-3.5" />
                      Send Starter Code to Scratchpad
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <pre className="p-4 font-mono text-xs text-slate-200 overflow-x-auto whitespace-pre leading-relaxed max-h-96">
            {activeProject.starterCode}
          </pre>
        </div>

        {/* 5. Interactive Milestone Checklist (Persisted in localStorage) */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-emerald-400">
                Interactive Project Milestone Checklist · Saved Automatically in localStorage
              </div>
              <h3 className="text-lg font-bold text-slate-100">
                Step-by-Step Build Milestones ({activeProjectDoneCount}/{activeProject.milestones.length} Completed)
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400">
              Click any milestone card below as you finish that step!
            </span>
          </div>

          <div className="space-y-3">
            {activeProject.milestones.map((milestone) => {
              const isDone = !!completedMilestones[milestone.id];
              return (
                <div
                  key={milestone.id}
                  onClick={() => onToggleMilestone(milestone.id, milestone.xpReward)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isDone
                      ? 'bg-emerald-950/30 border-emerald-500/70'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          isDone ? 'text-emerald-400' : 'text-slate-600'
                        }`}
                      />
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        STEP 0{milestone.stepNumber}
                      </span>
                      <span className="text-sm font-bold text-slate-100">
                        {milestone.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-mono font-semibold rounded border ${
                          isDone
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-600/60'
                            : 'bg-slate-900 text-slate-300 border-slate-800'
                        }`}
                      >
                        {isDone ? `✓ +${milestone.xpReward} XP Earned` : `+${milestone.xpReward} XP`}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pl-7 mb-3">
                    {isTechnicalMode
                      ? milestone.instructionTechnical
                      : milestone.instructionSimple}
                  </p>

                  <div className="pl-7">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-cyan-300 flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-slate-400 font-sans mr-2">
                          Local Verification Command:
                        </strong>
                        $ {milestone.verificationCommand}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
