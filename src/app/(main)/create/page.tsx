"use client";
import { useActionState } from "react";
import { storeCourse } from "@/lib/actions/course";

type FormState = {
  success: boolean;
  message: string;
};

export default function CreateCoursePage() {
  const [state, action] = useActionState<FormState, FormData>(storeCourse, {
    success: false,
    message: "",
  });

  return (
    <div className={"p-4 max-h-screen bg-zinc-900 rounded-xl"}>
      <h1 className="text-2xl font-bold mb-4">Generate a Course</h1>

      <form
        action={action}
        className="w-full mx-auto px-6 py-8 space-y-6 bg-zinc-800 text-white rounded-xl border border-zinc-800 shadow-md"
      >
        {/* Topic Field */}
        <div className="space-y-1">
          <label htmlFor="topic" className="text-sm font-medium text-zinc-300">
            What do you want to learn?{" "}
            <span className="text-xs text-zinc-400">(1–3 words)</span>
          </label>
          <input
            type="text"
            id="topic"
            name="topic"
            placeholder="e.g. JavaScript"
            maxLength={50}
            required
            className="w-full mt-1 bg-zinc-900 text-white border border-zinc-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-zinc-500 placeholder-zinc-500"
          />
        </div>

        {/* Experience Field */}
        <div className="space-y-1">
          <label
            htmlFor="experience"
            className="text-sm font-medium text-zinc-300"
          >
            How much experience do you have in this field?{" "}
            <span className="text-xs text-zinc-500">(1–3 words)</span>
          </label>
          <input
            type="text"
            id="experience"
            name="experience"
            placeholder="e.g. Beginner"
            maxLength={50}
            required
            className="w-full mt-1 bg-zinc-900 text-white border border-zinc-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-zinc-500 placeholder-zinc-500"
          />
        </div>

        {/* Additional Notes */}
        <div className="space-y-1">
          <label htmlFor="notes" className="text-sm font-medium text-zinc-300">
            Any other things you want us to consider?
          </label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Goals, learning style, schedule..."
            rows={4}
            className="w-full mt-1 bg-zinc-900 text-white border border-zinc-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-zinc-500 placeholder-zinc-500 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-linear-65 from-purple-400 to-pink-400 hover:bg-linear-90 hover:from-blue-400 hover:to-orange-300 text-white font-bold rounded-md py-2 text-sm transition-colors cursor-pointer uppercase tracking-widest"
        >
          Generate My Course
        </button>
      </form>

      {state?.message && (
        <p
          className={`mt-4 text-sm ${state.success ? "text-green-400" : "text-red-400"}`}
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
