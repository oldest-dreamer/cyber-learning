import React, { useState, useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  Timer,
  Flag,
  ArrowRight,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  Flame,
  Sparkles,
  Printer,
  Download,
  BarChart3,
  GraduationCap
} from 'lucide-react';
import {
  STAGE_CHECKPOINT_EXAMS,
  FINAL_SIMULATOR_EXAM,
  AcademyExamDefinition,
  ExamQuestionItem
} from '../data/examsData';
import { StageItem } from '../types/academy';

export interface SavedExamResult {
  examId: string;
  bestScore: number;
  totalQuestions: number;
  bestPercent: number;
  passed: boolean;
  attempts: number;
  lastCompletedAt: string;
}

interface ExamsAndMasteryProps {
  stages: StageItem[];
  completedLessons: Record<string, boolean>;
  totalXp: number;
  bestQuizStreak: number;
  solvedCodeCount: number;
  totalCodeCount: number;
  completedMilestoneCount: number;
  totalMilestoneCount: number;
  solvedBuilderCount: number;
  masteredFlashcardCount: number;
  examResults: Record<string, SavedExamResult>;
  onRecordExamResult: (
    examId: string,
    score: number,
    totalQuestions: number,
    passed: boolean,
    xpReward: number
  ) => void;
  learnerName: string;
  onChangeLearnerName: (name: string) => void;
  onJumpToModuleLesson: (moduleNumber: number) => void;
}

interface TopicBreakdownRow {
  topic: string;
  correct: number;
  total: number;
  percent: number;
  band: 'Weak' | 'Developing' | 'Strong';
  moduleNumber: number;
  lessonTitle: string;
}

export const ExamsAndMastery: React.FC<ExamsAndMasteryProps> = ({
  stages,
  completedLessons,
  totalXp,
  bestQuizStreak,
  solvedCodeCount,
  totalCodeCount,
  completedMilestoneCount,
  totalMilestoneCount,
  solvedBuilderCount,
  masteredFlashcardCount,
  examResults,
  onRecordExamResult,
  learnerName,
  onChangeLearnerName,
  onJumpToModuleLesson
}) => {
  const [activeSubTab, setActiveSubTab] = useState<
    'checkpoint-exams' | 'final-simulator' | 'mastery-certificate'
  >('checkpoint-exams');

  // Active running exam session state
  const [activeExam, setActiveExam] = useState<AcademyExamDefinition | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(600);
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [showAllReviewQuestions, setShowAllReviewQuestions] = useState<boolean>(false);

  const formatClock = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const startExamSession = (exam: AcademyExamDefinition) => {
    setActiveExam(exam);
    setCurrentQIndex(0);
    setUserAnswers({});
    setFlaggedQuestions({});
    setSecondsRemaining(exam.timeLimitSeconds);
    setExamSubmitted(false);
    setShowAllReviewQuestions(false);
  };

  const submitCurrentExam = (examToSubmit: AcademyExamDefinition, answers: Record<string, number>) => {
    let correctCount = 0;
    examToSubmit.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });
    const pct = Math.round((correctCount / examToSubmit.questions.length) * 100);
    const passed = pct >= examToSubmit.passThresholdPercent;
    onRecordExamResult(
      examToSubmit.id,
      correctCount,
      examToSubmit.questions.length,
      passed,
      examToSubmit.xpReward
    );
    setExamSubmitted(true);
  };

  // Countdown timer while an exam is active and not yet submitted
  useEffect(() => {
    if (!activeExam || examSubmitted) return;
    if (secondsRemaining <= 0) {
      submitCurrentExam(activeExam, userAnswers);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, examSubmitted, secondsRemaining, userAnswers]);

  const passedCheckpointCount = STAGE_CHECKPOINT_EXAMS.filter(
    (ex) => !!examResults[ex.id]?.passed
  ).length;
  const finalSimulatorResult = examResults[FINAL_SIMULATOR_EXAM.id];

  // Calculate all lessons across Stages 0-8
  const allLessons = stages.flatMap((s) => s.modules.flatMap((m) => m.lessons));
  const completedLessonCount = allLessons.filter((l) => !!completedLessons[l.id]).length;
  const overallStagePercent =
    allLessons.length > 0 ? Math.round((completedLessonCount / allLessons.length) * 100) : 0;

  // Exportable HTML Certificate Download Helper
  const handleDownloadCertificateHtml = () => {
    const displayName = learnerName.trim() || 'CyberForge Academy Graduate';
    const issueDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const certHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>CyberForge Academy Certificate - ${displayName}</title>
<style>
  body { background: #020617; color: #f8fafc; font-family: system-ui, -apple-system, sans-serif; padding: 40px; }
  .cert { max-width: 820px; margin: 0 auto; border: 3px solid #10b981; border-radius: 20px; padding: 48px; background: #0f172a; text-align: center; }
  .badge { color: #34d399; font-family: monospace; letter-spacing: 0.12em; text-transform: uppercase; font-size: 13px; }
  h1 { font-size: 34px; margin: 14px 0 8px; color: #f8fafc; }
  .recipient { font-size: 30px; font-weight: 800; color: #34d399; margin: 22px 0; border-bottom: 2px solid #1e293b; display: inline-block; padding-bottom: 8px; }
  p { color: #cbd5e1; line-height: 1.6; max-width: 640px; margin: 0 auto 24px; }
  .stats { display: flex; justify-content: center; gap: 24px; flex-wrap: wrap; margin: 24px 0; font-family: monospace; font-size: 13px; color: #38bdf8; }
  .footer { margin-top: 32px; font-size: 12px; color: #94a3b8; font-family: monospace; }
</style>
</head>
<body>
  <div class="cert">
    <div class="badge">CYBERFORGE ACADEMY · ZERO-TO-HERO LINUX &amp; CYBERSECURITY</div>
    <h1>Certificate of Mastery &amp; CTF Readiness</h1>
    <div>PROUDLY PRESENTED TO</div>
    <div class="recipient">${displayName}</div>
    <p>
      For completing the CyberForge Academy curriculum across Linux Command Mastery, Network Reconnaissance,
      OWASP Web Security, Reverse Shells, Linux Privilege Escalation, System Administration, Bash/Python Security Scripting,
      and Blue Team Log &amp; Packet Analysis.
    </p>
    <div class="stats">
      <span>Total XP: ${totalXp} XP</span>
      <span>Labs Completed: ${completedLessonCount}/${allLessons.length}</span>
      <span>Checkpoint Exams Passed: ${passedCheckpointCount}/${STAGE_CHECKPOINT_EXAMS.length}</span>
      <span>Final Readiness Simulator: ${finalSimulatorResult ? `${finalSimulatorResult.bestPercent}%` : 'Ready'}</span>
    </div>
    <div class="footer">Issued on ${issueDate} · Verification ID: CF-${totalXp}-${completedLessonCount}X</div>
  </div>
</body>
</html>`;

    const blob = new Blob([certHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CyberForge-Certificate-${displayName.replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // =========================================================================
  // RENDER ACTIVE EXAM RUNNER OR POST-EXAM WEAK-SPOT BREAKDOWN
  // =========================================================================
  if (activeExam) {
    const questions = activeExam.questions;
    const currentQuestion: ExamQuestionItem = questions[currentQIndex] || questions[0];
    const answeredCount = Object.keys(userAnswers).length;
    const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;

    if (examSubmitted) {
      // Compute overall score and Post-Exam Weak-Spot Breakdown per topic
      let totalCorrect = 0;
      const topicMap: Record<
        string,
        { correct: number; total: number; moduleNumber: number; lessonTitle: string }
      > = {};

      questions.forEach((q) => {
        const isCorrect = userAnswers[q.id] === q.correctIndex;
        if (isCorrect) totalCorrect += 1;

        if (!topicMap[q.topic]) {
          topicMap[q.topic] = {
            correct: 0,
            total: 0,
            moduleNumber: q.moduleNumber,
            lessonTitle: q.lessonTitle
          };
        }
        topicMap[q.topic].total += 1;
        if (isCorrect) topicMap[q.topic].correct += 1;
      });

      const scorePercent = Math.round((totalCorrect / questions.length) * 100);
      const passedExam = scorePercent >= activeExam.passThresholdPercent;

      const topicBreakdown: TopicBreakdownRow[] = Object.entries(topicMap)
        .map(([topic, data]) => {
          const pct = Math.round((data.correct / data.total) * 100);
          const band: 'Weak' | 'Developing' | 'Strong' =
            pct < 60 ? 'Weak' : pct < 80 ? 'Developing' : 'Strong';
          return {
            topic,
            correct: data.correct,
            total: data.total,
            percent: pct,
            band,
            moduleNumber: data.moduleNumber,
            lessonTitle: data.lessonTitle
          };
        })
        .sort((a, b) => a.percent - b.percent);

      const missedQuestions = questions.filter((q) => userAnswers[q.id] !== q.correctIndex);
      const questionsToDisplay = showAllReviewQuestions ? questions : missedQuestions;

      return (
        <div className="max-w-5xl mx-auto space-y-8 pb-16">
          {/* Post-Exam Score Banner */}
          <section
            className={`border-2 rounded-2xl p-6 sm:p-8 space-y-5 ${
              passedExam
                ? 'border-emerald-500/70 bg-emerald-950/20'
                : 'border-amber-500/70 bg-amber-950/20'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                      passedExam
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-amber-500 text-slate-950'
                    }`}
                  >
                    {passedExam
                      ? `PASSED · ${scorePercent}% (Threshold ${activeExam.passThresholdPercent}%)`
                      : `NEEDS REVIEW · ${scorePercent}% (Threshold ${activeExam.passThresholdPercent}%)`}
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    {totalCorrect} / {questions.length} Correct
                  </span>
                  {passedExam && (
                    <span className="text-xs font-mono text-emerald-400">
                      +{activeExam.xpReward} XP Earned
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-bold text-slate-100">{activeExam.title}</h1>
                <p className="text-sm text-slate-300">
                  {passedExam
                    ? 'Outstanding work! Review your topic accuracy breakdown below or jump straight into any missed concept.'
                    : 'You are close! Use the Weak-Spot Breakdown below to review the exact modules where points were lost, then retake the exam.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => startExamSession(activeExam)}
                  className="px-4 py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake This Exam
                </button>
                <button
                  type="button"
                  onClick={() => setActiveExam(null)}
                  className="px-4 py-2.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg cursor-pointer"
                >
                  Back to Exams &amp; Mastery Hub
                </button>
              </div>
            </div>
          </section>

          {/* 1. POST-EXAM WEAK-SPOT BREAKDOWN BY TOPIC (Weak / Developing / Strong) */}
          <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Post-Exam Weak-Spot Breakdown (Accuracy Per Topic)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Topics are sorted from lowest accuracy to highest so you can immediately target Weak (&lt;60%) and Developing (60–79%) areas.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-600/50">
                  Weak (&lt;60%)
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-600/50">
                  Developing (60–79%)
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-600/50">
                  Strong (80%+)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {topicBreakdown.map((row) => {
                const badgeStyle =
                  row.band === 'Strong'
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/60'
                    : row.band === 'Developing'
                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/60'
                    : 'bg-rose-950/80 text-rose-300 border-rose-500/60';

                const barColor =
                  row.band === 'Strong'
                    ? 'bg-emerald-500'
                    : row.band === 'Developing'
                    ? 'bg-amber-500'
                    : 'bg-rose-500';

                return (
                  <div
                    key={row.topic}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-slate-100">
                          {row.topic}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded border ${badgeStyle}`}
                        >
                          {row.band} · {row.correct}/{row.total} ({row.percent}%)
                        </span>
                      </div>

                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${barColor}`}
                          style={{ width: `${Math.max(8, row.percent)}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] text-slate-400 truncate">
                        {row.lessonTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToModuleLesson(row.moduleNumber)}
                        className="px-2.5 py-1 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 rounded-lg inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Jump to Lesson
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. PLAIN-ENGLISH EXPLANATIONS FOR EVERY MISSED QUESTION + JUMP TO LESSON */}
          <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-100">
                  {missedQuestions.length === 0
                    ? 'Perfect Score! Full Question & Explanation Review'
                    : `Missed Questions Review (${missedQuestions.length} Missed)`}
                </h2>
                <p className="text-xs text-slate-400">
                  Every question includes a plain-English explanation and a direct button to jump back to the exact lesson module.
                </p>
              </div>

              {missedQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllReviewQuestions((v) => !v)}
                  className="px-3 py-1.5 text-xs font-mono font-semibold bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg cursor-pointer"
                >
                  {showAllReviewQuestions
                    ? `Show Missed Questions Only (${missedQuestions.length})`
                    : `Show All ${questions.length} Questions`}
                </button>
              )}
            </div>

            <div className="space-y-4">
              {(questionsToDisplay.length === 0 ? questions : questionsToDisplay).map((q) => {
                const chosenIdx = userAnswers[q.id];
                const isCorrect = chosenIdx === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border space-y-3 ${
                      isCorrect
                        ? 'bg-slate-950/70 border-emerald-500/40'
                        : 'bg-slate-950/90 border-rose-500/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 text-xs font-mono font-bold rounded ${
                            isCorrect
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                              : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {isCorrect ? '✓ Correct' : '✗ Missed'}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-mono bg-slate-900 text-cyan-300 rounded border border-slate-800">
                          Topic: {q.topic}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onJumpToModuleLesson(q.moduleNumber)}
                        className="px-3 py-1.5 text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Jump to Lesson (Module {q.moduleNumber})
                      </button>
                    </div>

                    <div className="text-sm sm:text-base font-bold text-slate-100">
                      {q.question}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div
                        className={`p-3 rounded-lg border ${
                          isCorrect
                            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                            : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                        }`}
                      >
                        <div className="font-mono font-bold uppercase text-[10px] opacity-80">
                          Your Answer:
                        </div>
                        <div className="mt-0.5 font-medium">
                          {chosenIdx !== undefined ? q.options[chosenIdx] : 'No Answer Selected'}
                        </div>
                      </div>

                      <div className="p-3 rounded-lg border bg-emerald-950/40 border-emerald-500/50 text-emerald-200">
                        <div className="font-mono font-bold uppercase text-[10px] opacity-80">
                          Correct Answer:
                        </div>
                        <div className="mt-0.5 font-semibold">{q.options[q.correctIndex]}</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      <strong className="text-emerald-400">Plain-English Explanation: </strong>
                      {q.explanationSimple}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      );
    }

    // ACTIVE EXAM IN-PROGRESS VIEW (With Question Navigator Grid & Flag-For-Review Toggle)
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-16">
        {/* Exam Top Status Bar */}
        <section className="border border-slate-800 bg-slate-900/70 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-emerald-400 font-bold uppercase">
                {activeExam.type === 'final-simulator'
                  ? '40-Question Final Readiness Simulator'
                  : `Stage ${activeExam.stageNumber} Checkpoint Exam`}
              </span>
              <span>·</span>
              <span className="text-slate-300">
                Pass Threshold: {activeExam.passThresholdPercent}%
              </span>
              <span>·</span>
              <span className="text-cyan-300">
                Answered: {answeredCount}/{questions.length}
              </span>
              {flaggedCount > 0 && (
                <>
                  <span>·</span>
                  <span className="text-amber-300">Flagged for Review: {flaggedCount}</span>
                </>
              )}
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-100">{activeExam.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-bold inline-flex items-center gap-2 ${
                secondsRemaining <= 60
                  ? 'bg-rose-950/70 border-rose-500 text-rose-300'
                  : 'bg-slate-950 border-slate-800 text-emerald-400'
              }`}
            >
              <Timer className="w-4 h-4" />
              {formatClock(secondsRemaining)}
            </div>

            <button
              type="button"
              onClick={() => submitCurrentExam(activeExam, userAnswers)}
              className="px-4 py-2 text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl cursor-pointer"
            >
              Submit Exam ({answeredCount}/{questions.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="px-3 py-2 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl cursor-pointer"
            >
              Exit
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left 2 Columns: Active Question Card */}
          <section className="lg:col-span-2 border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-bold bg-slate-950 text-emerald-400 border border-slate-800 rounded">
                  Question {currentQIndex + 1} of {questions.length}
                </span>
                <span className="px-2.5 py-1 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                  {currentQuestion.topic}
                </span>
              </div>

              {/* Flag-for-Review Toggle */}
              <button
                type="button"
                onClick={() =>
                  setFlaggedQuestions((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id]
                  }))
                }
                className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  flaggedQuestions[currentQuestion.id]
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/60'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {flaggedQuestions[currentQuestion.id]
                  ? 'Flagged for Review'
                  : 'Flag for Review'}
              </button>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-100 leading-relaxed">
              {currentQuestion.question}
            </h2>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, optIdx) => {
                const isSelected = userAnswers[currentQuestion.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setUserAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }))
                    }
                    className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100 font-semibold'
                        : 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Navigation Bar */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentQIndex === 0}
                onClick={() => setCurrentQIndex((i) => Math.max(0, i - 1))}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border ${
                  currentQIndex === 0
                    ? 'bg-slate-950/40 border-slate-800/50 text-slate-600 cursor-not-allowed'
                    : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-slate-200 cursor-pointer'
                }`}
              >
                Previous Question
              </button>

              {currentQIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentQIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 py-2 text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Next Question
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => submitCurrentExam(activeExam, userAnswers)}
                  className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Finish &amp; Grade Exam
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>

          {/* Right Column: Question Navigator Grid */}
          <aside className="border border-slate-800 bg-slate-900/60 rounded-xl p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-100">Question Navigator Grid</h3>
              <p className="text-xs text-slate-400">
                Click any number to jump directly to that question. Flagged items are highlighted in amber.
              </p>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentQIndex;
                const isAnswered = userAnswers[q.id] !== undefined;
                const isFlagged = !!flaggedQuestions[q.id];

                let cellClass = 'bg-slate-950 border-slate-800 text-slate-400';
                if (isFlagged) {
                  cellClass = 'bg-amber-950/80 border-amber-400 text-amber-200 font-bold';
                } else if (isAnswered) {
                  cellClass = 'bg-emerald-950/70 border-emerald-500/70 text-emerald-200 font-semibold';
                }
                if (isCurrent) {
                  cellClass += ' ring-2 ring-cyan-400';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQIndex(idx)}
                    className={`h-9 rounded-lg border font-mono text-xs transition-all cursor-pointer flex items-center justify-center gap-0.5 ${cellClass}`}
                  >
                    <span>{idx + 1}</span>
                    {isFlagged && <Flag className="w-2.5 h-2.5 text-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-1.5 text-[11px] font-mono text-slate-400">
              <div className="flex items-center justify-between">
                <span>Answered:</span>
                <span className="text-emerald-400">
                  {answeredCount} / {questions.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Unanswered:</span>
                <span className="text-slate-300">{questions.length - answeredCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Flagged for Review:</span>
                <span className="text-amber-300">{flaggedCount}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => submitCurrentExam(activeExam, userAnswers)}
              className="w-full py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl cursor-pointer"
            >
              Submit &amp; View Weak-Spot Breakdown
            </button>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN EXAMS & MASTERY HUB (3 TABS: Stage Checkpoints, Final Simulator, Certificate)
  // =========================================================================
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header + Sub-Tab Switcher */}
      <div className="border-b border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              CyberForge Exams &amp; Mastery Center
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-cyan-300">
              Stage Exams Passed: {passedCheckpointCount}/{STAGE_CHECKPOINT_EXAMS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-amber-300">
              Final Simulator:{' '}
              {finalSimulatorResult
                ? `${finalSimulatorResult.bestPercent}% (${finalSimulatorResult.passed ? 'PASSED' : 'Attempted'})`
                : 'Not Taken Yet'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Stage Checkpoint Exams, 40-Q Final Simulator &amp; Mastery Certificate
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl">
            Prove your Linux and Cybersecurity mastery with timed Stage 0–8 Checkpoint Exams, the 40-question Final Readiness Simulator (80% pass threshold), diagnostic weak-spot breakdowns, and your customized completion certificate.
          </p>
        </div>

        <div className="inline-flex flex-wrap p-1.5 bg-slate-900 border border-slate-800 rounded-xl gap-1 self-start">
          <button
            type="button"
            onClick={() => setActiveSubTab('checkpoint-exams')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeSubTab === 'checkpoint-exams'
                ? 'bg-emerald-600 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            1. Stage Checkpoint Exams ({passedCheckpointCount}/9)
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('final-simulator')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeSubTab === 'final-simulator'
                ? 'bg-cyan-600 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            2. Final Readiness Simulator (40 Qs)
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('mastery-certificate')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeSubTab === 'mastery-certificate'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            3. Mastery Dashboard &amp; Certificate
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: STAGE CHECKPOINT EXAMS (STAGES 0–8)
      ===================================================================== */}
      {activeSubTab === 'checkpoint-exams' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAGE_CHECKPOINT_EXAMS.map((exam) => {
            const saved = examResults[exam.id];
            const isPassed = !!saved?.passed;

            return (
              <div
                key={exam.id}
                className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-all ${
                  isPassed
                    ? 'bg-slate-900/80 border-emerald-500/60'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-slate-950 text-emerald-400 border border-slate-800 rounded">
                      Stage {exam.stageNumber} Checkpoint · {exam.questions.length} Qs · 10 Min
                    </span>
                    {saved ? (
                      <span
                        className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded ${
                          isPassed
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                            : 'bg-amber-950 text-amber-300 border border-amber-500/50'
                        }`}
                      >
                        Best: {saved.bestScore}/{saved.totalQuestions} ({saved.bestPercent}%)
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-slate-500">
                        Pass: {exam.passThresholdPercent}% (+{exam.xpReward} XP)
                      </span>
                    )}
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
                    {exam.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {exam.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <span className="text-xs font-mono text-slate-400">
                    {saved
                      ? `${saved.attempts} attempt${saved.attempts > 1 ? 's' : ''}`
                      : 'Includes Weak-Spot Breakdown'}
                  </span>

                  <button
                    type="button"
                    onClick={() => startExamSession(exam)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer ${
                      isPassed
                        ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950'
                    }`}
                  >
                    {saved ? 'Retake Stage Exam' : 'Start 10-Q Stage Exam'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =====================================================================
          TAB 2: 40-QUESTION FINAL READINESS SIMULATOR
      ===================================================================== */}
      {activeSubTab === 'final-simulator' && (
        <section className="border-2 border-cyan-500/50 bg-slate-900/70 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                COMPREHENSIVE CAPSTONE EXAM · 40 QUESTIONS · 40 MINUTES
              </div>
              <h2 className="text-2xl font-bold text-slate-100">
                {FINAL_SIMULATOR_EXAM.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {FINAL_SIMULATOR_EXAM.subtitle}
              </p>
            </div>

            {finalSimulatorResult && (
              <div
                className={`p-4 rounded-xl border text-right font-mono ${
                  finalSimulatorResult.passed
                    ? 'bg-emerald-950/50 border-emerald-500/60 text-emerald-300'
                    : 'bg-amber-950/50 border-amber-500/60 text-amber-300'
                }`}
              >
                <div className="text-xs uppercase">Personal Best Score</div>
                <div className="text-2xl font-bold">
                  {finalSimulatorResult.bestScore} / {finalSimulatorResult.totalQuestions} (
                  {finalSimulatorResult.bestPercent}%)
                </div>
                <div className="text-xs">
                  {finalSimulatorResult.passed
                    ? '✓ CERTIFIED CTF & LINUX READY'
                    : 'Target: 80% (32/40) to Pass'}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-xs font-mono text-cyan-400 font-bold">
                1. Question Navigator Grid
              </div>
              <p className="text-xs text-slate-300">
                Jump freely between all 40 questions and see answered vs. unanswered items at a glance.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-xs font-mono text-amber-400 font-bold">
                2. Flag-for-Review Toggle
              </div>
              <p className="text-xs text-slate-300">
                Bookmark tricky questions in amber so you can revisit them before your 40-minute timer expires.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-xs font-mono text-emerald-400 font-bold">
                3. Weak-Spot Diagnostic Report
              </div>
              <p className="text-xs text-slate-300">
                Get topic-by-topic accuracy ratings (Weak / Developing / Strong) and 1-click "Jump to Lesson" links.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800">
            <div className="text-xs font-mono text-slate-400">
              Passing Score: 32 / 40 (80%) · Reward: +{FINAL_SIMULATOR_EXAM.xpReward} XP
            </div>

            <button
              type="button"
              onClick={() => startExamSession(FINAL_SIMULATOR_EXAM)}
              className="px-6 py-3 text-xs sm:text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl inline-flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Timer className="w-4 h-4" />
              {finalSimulatorResult
                ? 'Launch New 40-Question Simulator Attempt'
                : 'Launch 40-Question Final Readiness Simulator'}
            </button>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB 3: MASTERY DASHBOARD & COMPLETION CERTIFICATE
      ===================================================================== */}
      {activeSubTab === 'mastery-certificate' && (
        <div className="space-y-8">
          {/* Top KPI Summary Cards */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Total Academy XP</div>
              <div className="text-xl font-mono font-bold text-emerald-400">{totalXp} XP</div>
              <div className="text-[11px] text-slate-500">
                Labs + Drills + Exams
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Stages 0–8 Labs</div>
              <div className="text-xl font-mono font-bold text-cyan-300">
                {completedLessonCount}/{allLessons.length} ({overallStagePercent}%)
              </div>
              <div className="text-[11px] text-slate-500">
                22 Modules Completed
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Best Study Quiz Streak</div>
              <div className="text-xl font-mono font-bold text-amber-300 inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" />
                {bestQuizStreak} in a row
              </div>
              <div className="text-[11px] text-slate-500">
                Flashcards: {masteredFlashcardCount}/54 · Builder: {solvedBuilderCount}/20
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Labs &amp; Portfolio</div>
              <div className="text-xl font-mono font-bold text-purple-300">
                {solvedCodeCount}/{totalCodeCount} · {completedMilestoneCount}/{totalMilestoneCount}
              </div>
              <div className="text-[11px] text-slate-500">
                Code Snippets &amp; Project Milestones
              </div>
            </div>
          </section>

          {/* Visual Progress Bars Across All Stages (Stages 0–8) */}
          <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-100">
                Visual Mastery Progress Across All Stages (Stages 0–8)
              </h2>
              <span className="text-xs font-mono text-emerald-400">
                {passedCheckpointCount} / {STAGE_CHECKPOINT_EXAMS.length} Stage Checkpoint Exams Passed
              </span>
            </div>

            <div className="space-y-3">
              {stages.map((stage) => {
                const stageLessons = stage.modules.flatMap((m) => m.lessons);
                const doneInStage = stageLessons.filter((l) => !!completedLessons[l.id]).length;
                const stagePct =
                  stageLessons.length > 0
                    ? Math.round((doneInStage / stageLessons.length) * 100)
                    : 0;

                const matchingExam = STAGE_CHECKPOINT_EXAMS.find(
                  (e) => e.stageId === stage.id
                );
                const examRes = matchingExam ? examResults[matchingExam.id] : undefined;

                return (
                  <div
                    key={stage.id}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-100">{stage.title}</span>
                      <div className="flex flex-wrap items-center gap-3 font-mono">
                        <span className="text-emerald-400">
                          Labs: {doneInStage}/{stageLessons.length} ({stagePct}%)
                        </span>
                        <span
                          className={
                            examRes?.passed
                              ? 'text-cyan-300 font-bold'
                              : 'text-slate-400'
                          }
                        >
                          Exam:{' '}
                          {examRes
                            ? `${examRes.bestPercent}% (${examRes.passed ? 'PASSED' : 'Retry'})`
                            : 'Not Taken'}
                        </span>
                      </div>
                    </div>

                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{
                          width: `${Math.max(
                            6,
                            examRes?.passed ? Math.max(stagePct, examRes.bestPercent) : stagePct
                          )}%`
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Printable / Exportable CyberForge Academy Completion Certificate */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <label
                  htmlFor="cert-learner-name"
                  className="text-xs font-mono font-semibold text-slate-300 whitespace-nowrap"
                >
                  Customize Certificate Name:
                </label>
                <input
                  id="cert-learner-name"
                  type="text"
                  value={learnerName}
                  onChange={(e) => onChangeLearnerName(e.target.value)}
                  placeholder="Enter your full name or hacker handle..."
                  className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-emerald-300 font-semibold focus:outline-none focus:border-emerald-400 w-full sm:w-72"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-cyan-400" />
                  Print Certificate
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCertificateHtml}
                  className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export Printable Certificate (.html)
                </button>
              </div>
            </div>

            {/* Visual Certificate Card */}
            <div className="border-2 border-emerald-500/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
                <Award className="w-4 h-4 text-emerald-400" />
                CyberForge Academy · Official Credential
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-100 tracking-tight font-display">
                  Certificate of Completion &amp; CTF Readiness
                </h2>
                <p className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  This certifies that
                </p>
              </div>

              <div className="py-2">
                <div className="inline-block px-8 pb-2 border-b-2 border-emerald-500/70 text-2xl sm:text-4xl font-extrabold text-emerald-400 tracking-wide">
                  {learnerName.trim() || 'CyberForge Cadet'}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                has demonstrated hands-on proficiency across <strong>Stages 0–8</strong> of{' '}
                <strong>CyberForge Academy</strong>, blending Linux Command Line &amp; System Administration,
                Network Reconnaissance (Nmap &amp; Gobuster), OWASP Web Security, Reverse Shells &amp; Hash Cracking,
                Linux Privilege Escalation, Bash &amp; Python Security Automation, Defensive Code Review, and Blue Team Log Analysis.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-slate-400">Total XP Earned</div>
                  <div className="text-emerald-400 font-bold text-sm mt-0.5">{totalXp} XP</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-slate-400">Curriculum Labs</div>
                  <div className="text-cyan-300 font-bold text-sm mt-0.5">
                    {completedLessonCount} / {allLessons.length} Labs
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-slate-400">Stage Exams</div>
                  <div className="text-amber-300 font-bold text-sm mt-0.5">
                    {passedCheckpointCount} / {STAGE_CHECKPOINT_EXAMS.length} Passed
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                  <div className="text-slate-400">Final Simulator</div>
                  <div className="text-purple-300 font-bold text-sm mt-0.5">
                    {finalSimulatorResult
                      ? `${finalSimulatorResult.bestPercent}% Best`
                      : '80% Pass Target'}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-slate-400 border-t border-slate-800/80 max-w-3xl mx-auto">
                <span>
                  Issued:{' '}
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
                <span>Credential ID: CF-{totalXp}-{completedLessonCount}X</span>
                <span>Zero-to-Hero Linux &amp; Cybersecurity Track</span>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
