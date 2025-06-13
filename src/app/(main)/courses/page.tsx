import CourseCard from "@/components/main/course/course-card";
import { getCoursesSlice } from "@/lib/actions/course";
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

  const courses = await getCoursesSlice(start, end);

  return (
    <>
      <div className="p-4 bg-zinc-900 rounded-xl">
        <div className="flex mb-8 justify-between items-center">
          <h1 className="text-2xl font-bold">Courses</h1>
          <GenerateCourseButton />
        </div>
        <div className="grid grid-cols-1 gap-4  md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {courses.map((course: Course) => (
            <CourseCard key={course._id} courseObj={course} />
          ))}
        </div>
        <div className="mt-4">
          <CoursePagination currentPage={page} totalPages={2} />
        </div>
      </div>
    </>
  );
}
