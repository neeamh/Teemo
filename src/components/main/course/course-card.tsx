import Link from "next/link";
import { Course } from "@/types/course";

export default function CourseCard({ courseObj }: { courseObj: Course }) {
  const { course, _id } = courseObj;
  if (!course) return null;

  return (
    <Link href={`/dashboard/${_id}`} className="w-full h-40">
      <div className="flex flex-col justify-between w-full h-full rounded-lg shadow-lg bg-zinc-800 p-4 hover:bg-zinc-700 transition">
        <h1 className="text-xl flex-1/2 font-semibold text-white mb-2">
          {course.title}
        </h1>
        <p className="text-sm flex-1/2 text-gray-300 overflow-hidden text-ellipsis">
          {course.description}
        </p>
      </div>
    </Link>
  );
}
