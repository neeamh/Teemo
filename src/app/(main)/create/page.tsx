"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { storeCourse } from "@/lib/actions/course";

type FormState = {
  success: boolean;
  message: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 disabled:from-zinc-600 disabled:to-zinc-700 disabled:cursor-not-allowed text-white font-bold rounded-lg py-3 text-sm transition-all uppercase tracking-widest"
    >
      {pending ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Crafting your curriculum...
        </span>
      ) : (
        "Generate My Course"
      )}
    </button>
  );
}

export default function CreateCoursePage() {
  const [state, action] = useActionState<FormState, FormData>(storeCourse, {
    success: false,
    message: "",
  });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Generate a Course
        </h1>
        <p className="text-zinc-400">
          Describe what you want to learn and our AI will build a full
          curriculum for you.
        </p>
      </div>

      <form
        action={action}
        className="space-y-6 bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-6"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="topic"
            className="text-sm font-medium text-zinc-300 block"
          >
            What do you want to learn?
          </label>
          <input
            type="text"
            id="topic"
            name="topic"
            placeholder="e.g. Machine Learning, TypeScript, Guitar..."
            maxLength={80}
            required
            className="w-full bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 placeholder-zinc-600 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="experience"
            className="text-sm font-medium text-zinc-300 block"
          >
            What's your experience level?
          </label>
          <select
            id="experience"
            name="experience"
            required
            className="w-full bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-colors"
          >
            <option value="" disabled selected>
              Select your level...
            </option>
            <option value="Complete beginner — no prior experience">
              Complete beginner
            </option>
            <option value="Beginner — some basic familiarity">Beginner</option>
            <option value="Intermediate — comfortable with the basics">
              Intermediate
            </option>
            <option value="Advanced — solid understanding, want to go deeper">
              Advanced
            </option>
            <option value="Expert — looking for cutting-edge or niche topics">
              Expert
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="notes"
            className="text-sm font-medium text-zinc-300 block"
          >
            Any specific goals or constraints?{" "}
            <span className="text-zinc-600 font-normal">(optional)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            placeholder="e.g. I want to build a portfolio project, I have 2 hours per day, focus on practical exercises..."
            rows={3}
            className="w-full bg-zinc-900 text-white border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 placeholder-zinc-600 transition-colors resize-none"
          />
        </div>

        <SubmitButton />

        {state?.message && !state.success && (
          <p className="text-sm text-red-400 flex items-center gap-1.5">
            <span>⚠</span> {state.message}
          </p>
        )}
      </form>

      <p className="text-center text-zinc-600 text-xs mt-5">
        Course generation typically takes 20–40 seconds. Hang tight!
      </p>
    </div>
  );
}
