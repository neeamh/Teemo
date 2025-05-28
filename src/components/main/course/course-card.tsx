import Link from "next/link";

export default function CourseCard({ courseObj }: any) {
  const { course, _id } = courseObj;
  if (!course) return null;
  
  return (
    <Link href={`/dashboard/${_id}`} className="block max-w-xl h-40">
      <div className="flex flex-col justify-between w-full h-full rounded-lg shadow-lg bg-zinc-800 p-4 hover:bg-zinc-700 transition">
        <h1 className="text-xl flex-1/2 font-semibold text-white mb-2">
          {course.title}
        </h1>
        <p className="text-sm flex-1/2 text-gray-300">
          {course.description}
        </p>
      </div>
    </Link>
  );
}