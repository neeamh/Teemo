import { getCourseById } from "@/lib/actions/course";
import { notFound } from "next/navigation";
import ModuleAccordion from "@/components/main/course/module-accordion";
import Link from "next/link";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);
  if (!course) notFound();

  const { title, description, duration, modules, finalProject } = course.course;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back nav */}
      <div className="mb-6">
        <Link
          href="/courses"
          className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors flex items-center gap-1"
        >
          ← My Courses
        </Link>
      </div>

      {/* Course header */}
      <div className="mb-8 p-6 bg-zinc-800/50 border border-zinc-700/50 rounded-2xl">
        <h1 className="text-3xl font-bold text-white mb-3 leading-tight">
          {title}
        </h1>
        <p className="text-zinc-400 leading-relaxed mb-5">{description}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <span>🗂</span>
            <span>{modules.length} modules</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-400">
            <span>⏱</span>
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-yellow-400/80">
            <span>⚡</span>
            <span>Up to {modules.length * (3 * 10 + 50)} XP available</span>
          </div>
        </div>
      </div>

      {/* Modules */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          Course Modules
        </h2>
        <div>
          {modules.map((module, idx) => (
            <ModuleAccordion
              key={idx}
              module={module}
              moduleIndex={idx}
              courseId={courseId}
            />
          ))}
        </div>
      </div>

      {/* Final Project */}
      {finalProject && (
        <div className="p-6 rounded-2xl border border-yellow-400/20 bg-yellow-400/5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🚀</span>
            <h2 className="text-lg font-semibold text-yellow-400">
              Final Project
            </h2>
          </div>
          <h3 className="text-white font-medium mb-2">{finalProject.title}</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {finalProject.description}
          </p>
        </div>
      )}
    </div>
  );
}
