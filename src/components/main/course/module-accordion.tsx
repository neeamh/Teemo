"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Module, Resource } from "@/types/course";
import ModuleQuiz from "@/components/main/course/quiz/module-quiz";

interface ModuleAccordionProps {
  module: Module;
  moduleIndex: number;
  courseId: string;
}

export default function ModuleAccordion({
  module,
  moduleIndex,
  courseId,
}: ModuleAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-zinc-700/60 rounded-xl mb-3 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-zinc-800 hover:bg-zinc-700/60 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-zinc-700 text-zinc-400 text-xs font-bold flex items-center justify-center">
            {moduleIndex + 1}
          </span>
          <span className="font-semibold text-white text-sm sm:text-base">
            {module.title}
          </span>
        </div>
        <ChevronDown
          className={`flex-shrink-0 w-5 h-5 text-zinc-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="px-5 py-5 bg-zinc-900 border-t border-zinc-700/60">
          <p className="text-zinc-300 text-sm leading-relaxed mb-6">
            {module.description}
          </p>

          {/* Resources */}
          <div className="mb-2">
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              Resources
            </h3>
            <div className="space-y-2">
              {module.resources.map((resource: Resource) => (
                <a
                  key={resource.title}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 group"
                >
                  <span
                    className={`flex-shrink-0 text-xs px-2 py-0.5 rounded font-medium ${
                      resource.type === "video"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {resource.type === "video" ? "▶ Video" : "📄 Article"}
                  </span>
                  <span className="text-zinc-300 group-hover:text-white group-hover:underline text-sm transition-colors leading-snug">
                    {resource.title}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quiz */}
          <ModuleQuiz
            quiz={module.quiz}
            moduleIndex={moduleIndex}
            courseId={courseId}
          />
        </div>
      )}
    </div>
  );
}
