"use client";

import { useState, useEffect } from "react";
import { QuizQuestion } from "@/types/course";

interface ModuleQuizProps {
  quiz: QuizQuestion[];
  moduleIndex: number;
  courseId: string;
}

interface QuizResult {
  completed: boolean;
  score: number;
  total: number;
  xp: number;
}

export default function ModuleQuiz({
  quiz,
  moduleIndex,
  courseId,
}: ModuleQuizProps) {
  const storageKey = `teemo_quiz_${courseId}_${moduleIndex}`;

  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [savedResult, setSavedResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const result = JSON.parse(stored) as QuizResult;
      setSavedResult(result);
      setCompleted(true);
    }
  }, [storageKey]);

  if (!quiz || quiz.length === 0) return null;

  const question = quiz[currentQuestion];
  const progressPct = Math.round(((currentQuestion + 1) / quiz.length) * 100);
  const maxXp = quiz.length * 10 + 50;

  function handleOptionSelect(option: string) {
    if (answered) return;
    setSelectedOption(option);
    setAnswered(true);
    if (option === question.answer) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (currentQuestion + 1 < quiz.length) {
      setCurrentQuestion((q) => q + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      const passed = score / quiz.length >= 0.7;
      const xp = score * 10 + (passed ? 50 : 0);
      const result: QuizResult = {
        completed: true,
        score,
        total: quiz.length,
        xp,
      };
      localStorage.setItem(storageKey, JSON.stringify(result));
      setSavedResult(result);
      setCompleted(true);
    }
  }

  function handleRetake() {
    localStorage.removeItem(storageKey);
    setSavedResult(null);
    setCompleted(false);
    setStarted(false);
    setCurrentQuestion(0);
    setSelectedOption(null);
    setAnswered(false);
    setScore(0);
  }

  function getOptionStyle(option: string): string {
    const base =
      "w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-150 ";
    if (!answered) {
      return (
        base +
        "border-zinc-600 bg-zinc-800 text-zinc-200 hover:border-yellow-400/60 hover:bg-zinc-700 cursor-pointer"
      );
    }
    if (option === question.answer) {
      return base + "border-green-500 bg-green-500/20 text-green-300";
    }
    if (option === selectedOption) {
      return base + "border-red-500 bg-red-500/20 text-red-300";
    }
    return base + "border-zinc-700 bg-zinc-800/50 text-zinc-500";
  }

  // Completed state
  if (completed && savedResult) {
    const passed = savedResult.score / savedResult.total >= 0.7;
    return (
      <div className="mt-4 rounded-xl border border-zinc-700 bg-zinc-900 p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
            Module Quiz
          </h4>
          <button
            onClick={handleRetake}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2"
          >
            Retake
          </button>
        </div>
        <div className="text-center py-3">
          <div className="text-4xl mb-3">{passed ? "🎉" : "📖"}</div>
          <p className="text-lg font-bold text-white mb-1">
            {passed ? "Module Complete!" : "Keep Practicing!"}
          </p>
          <p className="text-zinc-400 text-sm mb-4">
            {savedResult.score}/{savedResult.total} correct
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="px-3 py-1 bg-yellow-400/15 border border-yellow-400/30 rounded-full text-yellow-400 text-sm font-bold">
              +{savedResult.xp} XP
            </span>
            {passed && (
              <span className="px-3 py-1 bg-green-500/15 border border-green-500/30 rounded-full text-green-400 text-sm font-medium">
                ✓ Passed
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Start screen
  if (!started) {
    return (
      <div className="mt-4 rounded-xl border border-zinc-700 bg-zinc-900 p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-1">
              Module Quiz
            </h4>
            <p className="text-zinc-500 text-xs">
              {quiz.length} questions · Earn up to {maxXp} XP
            </p>
          </div>
          <div className="text-2xl">🧠</div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-zinc-800/60 border border-zinc-700/50 text-xs text-zinc-400 mb-4">
          Score 70% or higher to pass and earn the completion bonus (+50 XP).
        </div>
        <button
          onClick={() => setStarted(true)}
          className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg text-sm transition-all"
        >
          Start Quiz →
        </button>
      </div>
    );
  }

  // Active quiz
  return (
    <div className="mt-4 rounded-xl border border-zinc-700 bg-zinc-900 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
          Module Quiz
        </h4>
        <span className="text-xs text-zinc-500">
          {currentQuestion + 1} / {quiz.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-zinc-800 rounded-full mb-5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question */}
      <p className="text-white font-medium text-base mb-5 leading-relaxed">
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-2 mb-5">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionSelect(option)}
            className={getOptionStyle(option)}
          >
            {answered && option === question.answer && (
              <span className="mr-2">✓</span>
            )}
            {answered && option === selectedOption && option !== question.answer && (
              <span className="mr-2">✗</span>
            )}
            {option}
          </button>
        ))}
      </div>

      {/* Feedback + Next */}
      {answered && (
        <div className="flex items-center justify-between">
          <p
            className={`text-sm font-medium ${selectedOption === question.answer ? "text-green-400" : "text-red-400"}`}
          >
            {selectedOption === question.answer
              ? "Correct! +10 XP"
              : `Incorrect. Answer: ${question.answer}`}
          </p>
          <button
            onClick={handleNext}
            className="px-5 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg text-sm font-semibold transition-colors"
          >
            {currentQuestion + 1 < quiz.length ? "Next →" : "Finish"}
          </button>
        </div>
      )}
    </div>
  );
}
