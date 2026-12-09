import React, { useState, useEffect } from 'react';
import {
  Flame,
  Timer,
  Terminal,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
  Sparkles,
  Layers,
  Zap,
  HelpCircle
} from 'lucide-react';
import {
  PRACTICE_TOPICS,
  PracticeTopic,
  QUICK_QUIZ_QUESTIONS,
  QuickQuizItem,
  COMMAND_BUILDER_CHALLENGES,
  CommandBuilderChallenge
} from '../data/practiceData';
import {
  FLASHCARD_CATEGORIES,
  FlashcardCategory,
  COMMAND_FLASHCARDS,
  CommandFlashcard
} from '../data/flashcardsData';

export type FlashcardMasteryStatus = 'mastered' | 'review';

interface PracticeArenaProps {
  bestQuizStreak: number;
  onUpdateBestStreak: (newStreak: number) => void;
  solvedBuilderIds: Record<string, boolean>;
  onSolveBuilderChallenge: (challengeId: string, xpReward: number) => void;
  onAwardQuizXp: (xp: number) => void;
  flashcardStatus: Record<string, FlashcardMasteryStatus>;
  onMarkFlashcard: (cardId: string, status: FlashcardMasteryStatus) => void;
  onResetFlashcards: () => void;
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  bestQuizStreak,
  onUpdateBestStreak,
  solvedBuilderIds,
  onSolveBuilderChallenge,
  onAwardQuizXp,
  flashcardStatus,
  onMarkFlashcard,
  onResetFlashcards
}) => {
  const [activeMode, setActiveMode] = useState<'quick-quiz' | 'command-builder' | 'flashcards'>(
    'flashcards'
  );

  // =========================================================================
  // MODE 1: 60-SECOND QUICK QUIZ STATE
  // =========================================================================
  const [quizTopic, setQuizTopic] = useState<'All' | PracticeTopic>('All');
  const [roundSize, setRoundSize] = useState<5 | 10>(5);
  const [roundQuestions, setRoundQuestions] = useState<QuickQuizItem[]>(() =>
    QUICK_QUIZ_QUESTIONS.slice(0, 5)
  );
  const [currentQIdx, setCurrentQIdx] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [roundScore, setRoundScore] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [timerActive, setTimerActive] = useState<boolean>(true);
  const [roundFinished, setRoundFinished] = useState<boolean>(false);

  const buildQuizRound = (topic: 'All' | PracticeTopic, count: 5 | 10) => {
    const pool =
      topic === 'All'
        ? [...QUICK_QUIZ_QUESTIONS]
        : QUICK_QUIZ_QUESTIONS.filter((q) => q.topic === topic);

    // If a single topic has 4 items and user asked for 5 or 10, pad with remaining topics
    const supplemented =
      pool.length >= count
        ? pool
        : [
            ...pool,
            ...QUICK_QUIZ_QUESTIONS.filter((q) => q.topic !== topic)
          ];

    const shuffled = [...supplemented].sort(() => Math.random() - 0.5);
    setRoundQuestions(shuffled.slice(0, count));
    setCurrentQIdx(0);
    setSelectedOptionIdx(null);
    setRoundScore(0);
    setTimeLeft(60);
    setRoundFinished(false);
    setTimerActive(true);
  };

  useEffect(() => {
    if (activeMode !== 'quick-quiz' || !timerActive || roundFinished) return;
    if (timeLeft <= 0) {
      setRoundFinished(true);
      setTimerActive(false);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRoundFinished(true);
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeMode, timerActive, roundFinished, timeLeft]);

  const currentQuestion = roundQuestions[currentQIdx] || roundQuestions[0];

  const handleSelectQuizOption = (optIdx: number) => {
    if (selectedOptionIdx !== null || roundFinished) return;
    setSelectedOptionIdx(optIdx);
    const isCorrect = optIdx === currentQuestion.correctIndex;
    if (isCorrect) {
      setRoundScore((s) => s + 1);
      const nextStreak = currentStreak + 1;
      setCurrentStreak(nextStreak);
      onUpdateBestStreak(nextStreak);
      onAwardQuizXp(25);
    } else {
      setCurrentStreak(0);
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentQIdx + 1 >= roundQuestions.length) {
      setRoundFinished(true);
      setTimerActive(false);
    } else {
      setCurrentQIdx((i) => i + 1);
      setSelectedOptionIdx(null);
    }
  };

  // =========================================================================
  // MODE 2: COMMAND BUILDER DRILL (20 CHALLENGES) STATE
  // =========================================================================
  const [builderTopicFilter, setBuilderTopicFilter] = useState<'All' | PracticeTopic>('All');
  const [activeBuilderId, setActiveBuilderId] = useState<string>(
    COMMAND_BUILDER_CHALLENGES[0].id
  );
  // Track chosen indices from scrambledPool so duplicate tokens (like 'grep') work cleanly
  const [pickedPoolIndices, setPickedPoolIndices] = useState<number[]>([]);
  const [showBuilderHint, setShowBuilderHint] = useState<boolean>(false);

  const filteredBuilderList =
    builderTopicFilter === 'All'
      ? COMMAND_BUILDER_CHALLENGES
      : COMMAND_BUILDER_CHALLENGES.filter((c) => c.topic === builderTopicFilter);

  const activeBuilder: CommandBuilderChallenge =
    COMMAND_BUILDER_CHALLENGES.find((c) => c.id === activeBuilderId) ||
    filteredBuilderList[0] ||
    COMMAND_BUILDER_CHALLENGES[0];

  useEffect(() => {
    setPickedPoolIndices([]);
    setShowBuilderHint(false);
  }, [activeBuilder.id]);

  const builtTokens = pickedPoolIndices.map((poolIdx) => activeBuilder.scrambledPool[poolIdx]);
  const targetTokens = activeBuilder.orderedTokens;

  const isExactMatch =
    builtTokens.length === targetTokens.length &&
    builtTokens.every((tok, idx) => tok === targetTokens[idx]);

  const isFilledWrong =
    builtTokens.length >= targetTokens.length && !isExactMatch;

  useEffect(() => {
    if (isExactMatch) {
      onSolveBuilderChallenge(activeBuilder.id, activeBuilder.xpReward);
    }
  }, [isExactMatch, activeBuilder.id, activeBuilder.xpReward]);

  const solvedBuilderCount = COMMAND_BUILDER_CHALLENGES.filter(
    (c) => !!solvedBuilderIds[c.id]
  ).length;

  const handlePickPoolToken = (poolIdx: number) => {
    if (pickedPoolIndices.includes(poolIdx) || isExactMatch) return;
    setPickedPoolIndices((prev) => [...prev, poolIdx]);
  };

  const handleRemoveBuiltToken = (builtIdx: number) => {
    setPickedPoolIndices((prev) => prev.filter((_, i) => i !== builtIdx));
  };

  const handleNextBuilderChallenge = () => {
    const idx = COMMAND_BUILDER_CHALLENGES.findIndex((c) => c.id === activeBuilder.id);
    const next =
      COMMAND_BUILDER_CHALLENGES[(idx + 1) % COMMAND_BUILDER_CHALLENGES.length];
    setBuilderTopicFilter('All');
    setActiveBuilderId(next.id);
  };

  // =========================================================================
  // MODE 3: COMMAND FLASHCARDS (54 FLIP-CARDS WITH PRIORITY QUEUE) STATE
  // =========================================================================
  const [flashcardCategory, setFlashcardCategory] = useState<'All' | FlashcardCategory>('All');
  const [onlyMissedFilter, setOnlyMissedFilter] = useState<boolean>(false);
  const [isCardFlipped, setIsCardFlipped] = useState<boolean>(false);
  const [activeCardId, setActiveCardId] = useState<string>(COMMAND_FLASHCARDS[0].id);

  const masteredFlashcardCount = COMMAND_FLASHCARDS.filter(
    (c) => flashcardStatus[c.id] === 'mastered'
  ).length;
  const reviewFlashcardCount = COMMAND_FLASHCARDS.filter(
    (c) => flashcardStatus[c.id] === 'review'
  ).length;

  // Priority-sort cards so missed ("review") cards ALWAYS come first, then unseen, then mastered
  const getPriorityWeight = (cardId: string): number => {
    const st = flashcardStatus[cardId];
    if (st === 'review') return 0; // Missed / Review Again prioritized first!
    if (!st) return 1; // Unseen next
    return 2; // Mastered ("Got It") last
  };

  const categoryFilteredCards =
    flashcardCategory === 'All'
      ? COMMAND_FLASHCARDS
      : COMMAND_FLASHCARDS.filter((c) => c.category === flashcardCategory);

  const activeDeck: CommandFlashcard[] = [...categoryFilteredCards]
    .filter((c) => (!onlyMissedFilter ? true : flashcardStatus[c.id] === 'review'))
    .sort((a, b) => {
      const wDiff = getPriorityWeight(a.id) - getPriorityWeight(b.id);
      return wDiff !== 0 ? wDiff : a.number - b.number;
    });

  const currentFlashcard: CommandFlashcard =
    activeDeck.find((c) => c.id === activeCardId) ||
    activeDeck[0] ||
    categoryFilteredCards[0] ||
    COMMAND_FLASHCARDS[0];

  const currentDeckIndex = Math.max(
    0,
    activeDeck.findIndex((c) => c.id === currentFlashcard.id)
  );

  useEffect(() => {
    setIsCardFlipped(false);
  }, [currentFlashcard.id]);

  const handleGradeFlashcard = (status: FlashcardMasteryStatus) => {
    // Pick the next card in the prioritized queue before updating status
    const remainingPool = activeDeck.filter((c) => c.id !== currentFlashcard.id);
    onMarkFlashcard(currentFlashcard.id, status);
    setIsCardFlipped(false);

    if (remainingPool.length > 0) {
      // Advance to next card in queue (or wrap around to top of priority queue)
      const nextIdx = currentDeckIndex < remainingPool.length ? currentDeckIndex : 0;
      setActiveCardId(remainingPool[nextIdx].id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Banner + Mode Switcher Tabs */}
      <div className="border-b border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              CyberForge Practice Arena
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-amber-300 inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              Best Streak: {bestQuizStreak}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-cyan-300">
              Command Builder: {solvedBuilderCount}/20
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-emerald-300">
              Flashcards: {masteredFlashcardCount}/{COMMAND_FLASHCARDS.length} Mastered
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Speed Drills, Command Builder &amp; 54-Card Flashcard Deck
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl">
            Lock in your Linux and CTF reflexes with timed 60-second multiple-choice rounds, 20 scrambled command-chip challenges, and 54 smart flip-cards that prioritize missed commands first.
          </p>
        </div>

        {/* 3 Practice Arena Mode Tabs */}
        <div className="inline-flex flex-wrap p-1.5 bg-slate-900 border border-slate-800 rounded-xl gap-1 self-start">
          <button
            type="button"
            onClick={() => setActiveMode('quick-quiz')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeMode === 'quick-quiz'
                ? 'bg-emerald-600 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            1. 60-Second Quick Quiz
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('command-builder')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeMode === 'command-builder'
                ? 'bg-cyan-600 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            2. Command Builder ({solvedBuilderCount}/20)
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('flashcards')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeMode === 'flashcards'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            3. Command Flashcards ({masteredFlashcardCount}/54)
          </button>
        </div>
      </div>

      {/* =====================================================================
          MODE 1: 60-SECOND QUICK QUIZ
      ===================================================================== */}
      {activeMode === 'quick-quiz' && (
        <div className="space-y-6">
          {/* Controls Bar: Topic Filter + 5 or 10 Questions + Streak & Timer */}
          <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Topic Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', ...PRACTICE_TOPICS] as const).map((topic) => {
                  const isSelected = quizTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setQuizTopic(topic);
                        buildQuizRound(topic, roundSize);
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-600 text-slate-950 border-emerald-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {topic === 'All' ? 'All Topics' : topic}
                    </button>
                  );
                })}
              </div>

              {/* Round Length Selector (5 or 10 Questions) */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Round Size:</span>
                <div className="inline-flex p-1 bg-slate-950 border border-slate-800 rounded-lg">
                  {([5, 10] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setRoundSize(sz);
                        buildQuizRound(quizTopic, sz);
                      }}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded cursor-pointer ${
                        roundSize === sz
                          ? 'bg-cyan-600 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {sz} Qs
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Scoreboard: 60s Countdown + Current Streak + Personal Best Streak */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800/80">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 inline-flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-emerald-400" />
                  Clock
                </span>
                <span
                  className={`font-mono text-sm font-bold ${
                    timeLeft <= 10 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {timeLeft}s
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Question</span>
                <span className="font-mono text-sm font-bold text-slate-100">
                  {currentQIdx + 1} / {roundQuestions.length}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 inline-flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-400" />
                  Active Streak
                </span>
                <span className="font-mono text-sm font-bold text-amber-300">
                  {currentStreak} in a row
                </span>
              </div>

              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-700/50 flex items-center justify-between">
                <span className="text-xs text-amber-300 inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-400" />
                  Best Streak
                </span>
                <span className="font-mono text-sm font-bold text-amber-300">
                  {bestQuizStreak}
                </span>
              </div>
            </div>
          </section>

          {/* Active Question Card OR Round Summary */}
          {roundFinished ? (
            <section className="border border-emerald-500/50 bg-slate-900/70 rounded-xl p-8 text-center space-y-5">
              <Award className="w-12 h-12 text-emerald-400 mx-auto" />
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-emerald-400 font-semibold">
                  60-SECOND ROUND COMPLETE!
                </div>
                <h2 className="text-2xl font-bold text-slate-100">
                  You Scored {roundScore} / {roundQuestions.length} ({Math.round((roundScore / roundQuestions.length) * 100)}%)
                </h2>
                <p className="text-sm text-slate-300">
                  Current Streak: <strong className="text-amber-300">{currentStreak}</strong> · Personal Best Streak:{' '}
                  <strong className="text-emerald-300">{bestQuizStreak}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => buildQuizRound(quizTopic, roundSize)}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Play Another {roundSize}-Question Round (60s)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('command-builder')}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  Switch to Command Builder Drill
                </button>
              </div>
            </section>
          ) : (
            <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                  Topic: {currentQuestion.topic}
                </span>
                <button
                  type="button"
                  onClick={() => buildQuizRound(quizTopic, roundSize)}
                  className="text-xs text-slate-400 hover:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart 60s Clock
                </button>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="grid grid-cols-1 gap-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOptionIdx !== null;
                  const isChosen = selectedOptionIdx === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let btnStyle =
                    'bg-slate-950/80 border-slate-800 text-slate-200 hover:bg-slate-950 hover:border-slate-700';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        'bg-emerald-950/70 border-emerald-500 text-emerald-100 font-semibold';
                    } else if (isChosen) {
                      btnStyle = 'bg-rose-950/70 border-rose-500 text-rose-200';
                    } else {
                      btnStyle = 'bg-slate-950/40 border-slate-800/60 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Plain-English Feedback after clicking */}
              {selectedOptionIdx !== null && (
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div
                      className={`text-xs font-bold font-mono ${
                        selectedOptionIdx === currentQuestion.correctIndex
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {selectedOptionIdx === currentQuestion.correctIndex
                        ? '✓ SPOT ON! (+25 XP · Streak: ' + currentStreak + ')'
                        : 'NOT QUITE — HERE IS WHY IN PLAIN ENGLISH:'}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {currentQuestion.feedbackSimple}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextQuizQuestion}
                    className="px-4 py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {currentQIdx + 1 >= roundQuestions.length
                      ? 'Finish Round'
                      : 'Next Question'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* =====================================================================
          MODE 2: COMMAND BUILDER DRILL (20 SCRAMBLED CHIP CHALLENGES)
      ===================================================================== */}
      {activeMode === 'command-builder' && (
        <div className="space-y-6">
          {/* Topic Filter + 20 Challenge Number Grid */}
          <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', ...PRACTICE_TOPICS] as const).map((topic) => {
                  const isSelected = builderTopicFilter === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setBuilderTopicFilter(topic);
                        const firstInTopic =
                          topic === 'All'
                            ? COMMAND_BUILDER_CHALLENGES[0]
                            : COMMAND_BUILDER_CHALLENGES.find((c) => c.topic === topic);
                        if (firstInTopic) setActiveBuilderId(firstInTopic.id);
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-600 text-slate-950 border-cyan-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {topic === 'All' ? 'All 20 Drills' : topic}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-mono text-emerald-400">
                {solvedBuilderCount} / 20 Command Drills Mastered (+50 XP each)
              </span>
            </div>

            {/* 20 Challenge Selector Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
              {filteredBuilderList.map((ch) => {
                const isSelected = ch.id === activeBuilder.id;
                const isSolved = !!solvedBuilderIds[ch.id];
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveBuilderId(ch.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-slate-950 border-cyan-400 text-slate-100'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        #{ch.number}
                      </span>
                      {isSolved ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500">
                          {ch.topic}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-100 line-clamp-1">
                      {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Command Builder Challenge Workspace */}
          <section className="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                    Drill #{activeBuilder.number} of 20
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-mono bg-slate-950 text-emerald-300 border border-slate-800 rounded">
                    Topic: {activeBuilder.topic}
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800 rounded">
                    Target Length: {targetTokens.length} Chips
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">
                  {activeBuilder.title}
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  <strong className="text-emerald-400">Your Goal: </strong>
                  {activeBuilder.goalSimple}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowBuilderHint((v) => !v)}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-700/50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                {showBuilderHint ? 'Hide Hint' : 'Need a Hint?'}
              </button>
            </div>

            {showBuilderHint && (
              <div className="p-3.5 rounded-xl bg-amber-950/35 border border-amber-700/60 text-xs text-amber-200 font-mono">
                Hint: The command starts with{' '}
                <strong className="text-amber-300">
                  {targetTokens[0]} {targetTokens[1] || ''}
                </strong>{' '}
                and uses exactly <strong>{targetTokens.length}</strong> chips.
              </div>
            )}

            {/* 1. Assembled Command Terminal Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-200">
                  1. Assembled Terminal Command (Click a placed chip to remove it):
                </span>
                <button
                  type="button"
                  onClick={() => setPickedPoolIndices([])}
                  className="text-xs font-mono text-slate-400 hover:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear Command Slot
                </button>
              </div>

              <div
                className={`min-h-16 p-4 rounded-xl bg-slate-950 border-2 flex flex-wrap items-center gap-2 transition-colors ${
                  isExactMatch
                    ? 'border-emerald-500 bg-emerald-950/20'
                    : isFilledWrong
                    ? 'border-rose-500 bg-rose-950/20'
                    : 'border-slate-800'
                }`}
              >
                <span className="font-mono text-sm font-bold text-emerald-400 mr-1 select-none">
                  cadet@cyberforge:~$
                </span>

                {builtTokens.length === 0 ? (
                  <span className="text-xs font-mono text-slate-500">
                    Click the command &amp; flag chips in the pool below in the right order...
                  </span>
                ) : (
                  builtTokens.map((tok, builtIdx) => (
                    <button
                      key={`${tok}-${builtIdx}`}
                      type="button"
                      onClick={() => handleRemoveBuiltToken(builtIdx)}
                      className="px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold bg-emerald-950/90 text-emerald-200 border border-emerald-500/70 hover:bg-rose-950 hover:border-rose-500 transition-colors cursor-pointer"
                      title="Click to remove this chip"
                    >
                      {tok}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* 2. Scrambled Command Chip Pool */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-300">
                2. Scrambled Command &amp; Flag Chips (Click in Order — Watch Out for Decoy Chips!):
              </div>
              <div className="flex flex-wrap gap-2.5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                {activeBuilder.scrambledPool.map((tok, poolIdx) => {
                  const isUsed = pickedPoolIndices.includes(poolIdx);
                  return (
                    <button
                      key={`${tok}-${poolIdx}`}
                      type="button"
                      disabled={isUsed || isExactMatch}
                      onClick={() => handlePickPoolToken(poolIdx)}
                      className={`px-3.5 py-2 rounded-lg font-mono text-xs sm:text-sm font-semibold border transition-all ${
                        isUsed
                          ? 'bg-slate-900/40 border-slate-800/50 text-slate-600 cursor-not-allowed'
                          : 'bg-slate-900 hover:bg-slate-800 text-cyan-200 border-cyan-500/50 cursor-pointer shadow-sm'
                      }`}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Live Validation Banner */}
            {isExactMatch && (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono font-bold text-emerald-400 inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    VALID COMMAND BUILT! (+{activeBuilder.xpReward} XP)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {activeBuilder.whyItWorksSimple}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNextBuilderChallenge}
                  className="px-4 py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  Next Command Drill
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {isFilledWrong && (
              <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono font-bold text-rose-300">
                    NOT QUITE IN THE RIGHT ORDER
                  </div>
                  <p className="text-xs text-rose-100 leading-relaxed">
                    Check the order of your command, flags, and target argument—or click a chip in the terminal slot above to remove it!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPickedPoolIndices([])}
                  className="px-3.5 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Chips
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* =====================================================================
          MODE 3: COMMAND FLASHCARDS (54 HIGH-VALUE FLIP-CARDS)
      ===================================================================== */}
      {activeMode === 'flashcards' && (
        <div className="space-y-6">
          {/* Category Filter + Mastery Stats + Priority Queue Controls */}
          <section className="border border-slate-800 bg-slate-900/50 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* 6 Category Filters + All 54 Cards */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', ...FLASHCARD_CATEGORIES] as const).map((cat) => {
                  const isSelected = flashcardCategory === cat;
                  const countInCat =
                    cat === 'All'
                      ? COMMAND_FLASHCARDS.length
                      : COMMAND_FLASHCARDS.filter((c) => c.category === cat).length;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setFlashcardCategory(cat);
                        setOnlyMissedFilter(false);
                        const pool =
                          cat === 'All'
                            ? COMMAND_FLASHCARDS
                            : COMMAND_FLASHCARDS.filter((c) => c.category === cat);
                        const sorted = [...pool].sort((a, b) => {
                          const wDiff = getPriorityWeight(a.id) - getPriorityWeight(b.id);
                          return wDiff !== 0 ? wDiff : a.number - b.number;
                        });
                        if (sorted[0]) setActiveCardId(sorted[0].id);
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {cat === 'All' ? `All Cards (${countInCat})` : `${cat} (${countInCat})`}
                    </button>
                  );
                })}
              </div>

              {/* Missed-Only Queue Toggle + Reset Deck */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !onlyMissedFilter;
                    setOnlyMissedFilter(nextVal);
                    if (nextVal) {
                      const firstMissed = categoryFilteredCards.find(
                        (c) => flashcardStatus[c.id] === 'review'
                      );
                      if (firstMissed) setActiveCardId(firstMissed.id);
                    }
                  }}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${
                    onlyMissedFilter
                      ? 'bg-rose-600 text-white border-rose-400'
                      : 'bg-slate-950 text-amber-300 border-amber-700/60 hover:bg-slate-900'
                  }`}
                >
                  {onlyMissedFilter
                    ? `Showing Review Queue Only (${reviewFlashcardCount})`
                    : `Review Queue Prioritized First (${reviewFlashcardCount} Marked)`}
                </button>

                {(masteredFlashcardCount > 0 || reviewFlashcardCount > 0) && (
                  <button
                    type="button"
                    onClick={onResetFlashcards}
                    className="px-2.5 py-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 bg-slate-950 border border-slate-800 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                    title="Reset flashcard mastery progress"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Mastery
                  </button>
                )}
              </div>
            </div>

            {/* Mastery Scoreboard Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800/80">
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-700/50 flex items-center justify-between">
                <span className="text-xs text-emerald-300 font-semibold inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Mastered ("Got It")
                </span>
                <span className="font-mono text-sm font-bold text-emerald-300">
                  {masteredFlashcardCount} / {COMMAND_FLASHCARDS.length}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-700/50 flex items-center justify-between">
                <span className="text-xs text-amber-300 font-semibold inline-flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-amber-400" />
                  Prioritized for Review Again
                </span>
                <span className="font-mono text-sm font-bold text-amber-300">
                  {reviewFlashcardCount} Cards
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Unseen / Remaining in Deck
                </span>
                <span className="font-mono text-sm font-bold text-slate-200">
                  {COMMAND_FLASHCARDS.length - masteredFlashcardCount - reviewFlashcardCount} Cards
                </span>
              </div>
            </div>
          </section>

          {/* If user toggled "Only Missed" but hasn't marked any card "Review Again" yet */}
          {onlyMissedFilter && activeDeck.length === 0 ? (
            <section className="border border-emerald-500/40 bg-slate-900/60 rounded-xl p-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-100">
                  Zero Cards Waiting in Your "Review Again" Queue!
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  You have no cards marked "Review Again" in this category. Switch back to the full deck to study all 54 cards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOnlyMissedFilter(false)}
                className="px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg cursor-pointer"
              >
                Show Full Prioritized Deck
              </button>
            </section>
          ) : (
            /* Main Interactive 2-Sided Flip-Card */
            <section className="space-y-5">
              <div
                className={`border-2 rounded-2xl p-6 sm:p-8 transition-all ${
                  isCardFlipped
                    ? 'bg-slate-900/90 border-emerald-500/70'
                    : flashcardStatus[currentFlashcard.id] === 'review'
                    ? 'bg-slate-900/75 border-amber-500/70'
                    : 'bg-slate-900/70 border-slate-800'
                }`}
              >
                {/* Card Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-slate-950 text-amber-300 border border-slate-800 rounded">
                      Card #{currentFlashcard.number} of 54
                    </span>
                    <span className="px-2.5 py-1 text-xs font-mono bg-slate-950 text-cyan-300 border border-slate-800 rounded">
                      {currentFlashcard.category}
                    </span>
                    {flashcardStatus[currentFlashcard.id] === 'review' && (
                      <span className="px-2.5 py-1 text-xs font-mono font-bold bg-amber-950/80 text-amber-300 border border-amber-500/60 rounded">
                        ★ Prioritized: Review Again
                      </span>
                    )}
                    {flashcardStatus[currentFlashcard.id] === 'mastered' && (
                      <span className="px-2.5 py-1 text-xs font-mono font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/60 rounded">
                        ✓ Mastered ("Got It")
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-mono text-slate-400">
                    Queue Position: {currentDeckIndex + 1} / {activeDeck.length}
                  </span>
                </div>

                {/* FRONT OF CARD: Real-World Beginner Goal */}
                {!isCardFlipped ? (
                  <div className="py-10 text-center space-y-6 max-w-2xl mx-auto">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      FRONT OF CARD · REAL-WORLD BEGINNER GOAL
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-100 leading-relaxed">
                      "{currentFlashcard.frontGoal}"
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Say or picture the exact Linux/CTF command and its flags in your head, then flip the card to check your answer.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setIsCardFlipped(true)}
                        className="px-6 py-3 text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer shadow-md"
                      >
                        <Layers className="w-4 h-4" />
                        Flip Card to Reveal Command &amp; Flag Breakdown
                      </button>
                    </div>
                  </div>
                ) : (
                  /* BACK OF CARD: Exact Command + Flag Breakdown + 1-Line Cyber-Linux Connection */
                  <div className="pt-6 space-y-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                        BACK OF CARD · EXACT COMMAND &amp; FLAG BREAKDOWN
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsCardFlipped(false)}
                        className="text-xs font-mono text-slate-400 hover:text-slate-200 underline cursor-pointer"
                      >
                        Flip Back to Goal
                      </button>
                    </div>

                    {/* Goal Reminder */}
                    <div className="text-xs sm:text-sm text-slate-300">
                      <strong className="text-slate-100">Goal:</strong> {currentFlashcard.frontGoal}
                    </div>

                    {/* 1. Exact Command Box */}
                    <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/60 font-mono text-sm sm:text-base text-emerald-300 flex items-center gap-2.5 overflow-x-auto">
                      <span className="text-slate-500 select-none shrink-0">
                        cadet@cyberforge:~$
                      </span>
                      <span className="font-bold text-emerald-300">
                        {currentFlashcard.exactCommand}
                      </span>
                    </div>

                    {/* 2. Plain-English Breakdown of Every Flag */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                        Plain-English Breakdown of Every Command &amp; Flag:
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {currentFlashcard.flagBreakdown.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                          >
                            <span className="px-2.5 py-1 rounded bg-cyan-950/70 border border-cyan-500/40 font-mono text-xs sm:text-sm font-bold text-cyan-300 shrink-0 self-start">
                              {item.part}
                            </span>
                            <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                              {item.meaningSimple}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. 1-Line Cyber-Linux Connection Note */}
                    <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-600/50 space-y-1">
                      <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                        Cyber–Linux Connection:
                      </div>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {currentFlashcard.cyberLinuxConnection}
                      </p>
                    </div>

                    {/* 4. "Got It" and "Review Again" Action Buttons */}
                    <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-400">
                        Did you know this command and its flags? Clicking{' '}
                        <strong className="text-amber-300">Review Again</strong> keeps this card at the front of your deck.
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleGradeFlashcard('review')}
                          className="px-4 py-2.5 text-xs sm:text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/70 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4 text-amber-400" />
                          Review Again (Prioritize First)
                        </button>

                        <button
                          type="button"
                          onClick={() => handleGradeFlashcard('mastered')}
                          className="px-5 py-2.5 text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Got It (+15 XP · Mastered)
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Prioritized Deck Navigator Grid (Review Cards Shown First!) */}
              <div className="border border-slate-800 bg-slate-900/50 rounded-xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-200">
                    Prioritized Deck Queue (Missed "Review Again" Cards Float to the Front):
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-mono">
                    <span className="text-amber-300">★ Review Again</span>
                    <span className="text-slate-400">○ Unseen</span>
                    <span className="text-emerald-400">✓ Got It</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2">
                  {activeDeck.map((card) => {
                    const st = flashcardStatus[card.id];
                    const isSelected = card.id === currentFlashcard.id;

                    let pillStyle =
                      'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700';
                    if (st === 'review') {
                      pillStyle =
                        'bg-amber-950/60 border-amber-500/70 text-amber-200 font-semibold';
                    } else if (st === 'mastered') {
                      pillStyle =
                        'bg-emerald-950/50 border-emerald-600/60 text-emerald-300';
                    }

                    if (isSelected) {
                      pillStyle += ' ring-2 ring-cyan-400';
                    }

                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveCardId(card.id)}
                        className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between ${pillStyle}`}
                        title={card.frontGoal}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span>#{card.number}</span>
                          <span>
                            {st === 'review' ? '★' : st === 'mastered' ? '✓' : '○'}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono truncate mt-1 opacity-85">
                          {card.exactCommand.split(' ')[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
