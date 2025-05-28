'use client';
import {useActionState} from "react";
import {storeCourse} from "@/lib/actions/course";

export default function CreateCoursePage() {
  // @ts-ignore
  const [state, action, isPending] = useActionState(storeCourse, {});
  return (
    <div className={ "flex flex-col items-center  min-h-screen bg-zinc-900 rounded-xl"}>
      <h1 className=" px-4 text-2xl font-bold mb-4" >Generate a Course</h1>
      <form action={action} className="max-w-xl mx-auto px-6 py-8 space-y-6 bg-zinc-700 text-white rounded-xl border border-zinc-800 shadow-md">
        {/* Topic Field */}
        <div className="space-y-1">
          <label htmlFor="topic" className="text-sm font-medium text-zinc-300">
            What do you want to learn? <span className="text-xs text-zinc-400">(1–3 words)</span>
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
          <label htmlFor="experience" className="text-sm font-medium text-zinc-300">
            How much experience do you have in this field? <span className="text-xs text-zinc-500">(1–3 words)</span>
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
        
        {/* Submit */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-white text-black font-medium rounded-md py-2 text-sm hover:bg-zinc-100 transition-colors"
        >
          Generate My Course
        </button>
      </form>
    </div>
  );
  
}