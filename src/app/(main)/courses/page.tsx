import CourseCard from "@/components/main/course/course-card";
import { getCoursesSlice, getTotalCoursesCount } from "@/lib/actions/course";
import { redirect } from "next/navigation";
import { CoursePagination } from "@/components/main/course/course-pagination";
import GenerateCourseButton from "@/components/main/course/generate-course-button";
import { Course } from "@/types/course";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const page = parseInt(resolvedSearchParams.page || "1");
  const limit = 6;

  if (isNaN(page) || page < 1) redirect("/courses?page=1");

  const start = (page - 1) * limit;
  const end = start + limit;

  const [courses, totalCourses] = await Promise.all([
    getCoursesSlice(start, end),
    getTotalCoursesCount(),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalCourses / limit));

  if (page > totalPages) redirect(`/courses?page=${totalPages}`);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex mb-8 justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">My Courses</h1>
          {totalCourses > 0 && (
            <p className="text-zinc-500 text-sm mt-0.5">
              {totalCourses} course{totalCourses !== 1 ? "s" : ""} generated
            </p>
          )}
        </div>
        <GenerateCourseButton />
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-zinc-700 rounded-2xl">
          <div className="text-5xl mb-4">📚</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            No courses yet
          </h2>
          <p className="text-zinc-500 mb-6">
            Generate your first AI-powered course to get started.
          </p>
          <GenerateCourseButton />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course: Course) => (
              <CourseCard key={course._id} courseObj={course} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="mt-8">
              <CoursePagination currentPage={page} totalPages={totalPages} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
