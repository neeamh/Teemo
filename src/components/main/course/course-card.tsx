import Link from "next/link";
import { Course } from "@/types/course";

export default function CourseCard({ courseObj }: { courseObj: Course }) {
  const { course, _id } = courseObj;
  if (!course) return null;

  return (
    <Link href={`/courses/${_id}`} className="w-full group">
      <div className="flex flex-col h-44 rounded-xl border border-zinc-700/50 bg-zinc-800/60 p-5 hover:border-yellow-400/30 hover:bg-zinc-800 transition-all duration-200">
        <h2 className="text-base font-semibold text-white mb-2 line-clamp-2 leading-snug group-hover:text-yellow-400 transition-colors">
          {course.title}
        </h2>
        <p className="text-sm text-zinc-400 overflow-hidden text-ellipsis line-clamp-2 flex-1 leading-relaxed">
          {course.description}
        </p>
        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-zinc-700/50 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <span>🗂</span>
            {course.modules.length} modules
          </span>
          <span className="flex items-center gap-1">
            <span>⏱</span>
            {course.duration}
          </span>
        </div>
      </div>
    </Link>
  );
}
