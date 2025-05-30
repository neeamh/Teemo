// src/app/(main)/dashboard/[courseId]/page.tsx

import { getCourseById } from "@/lib/actions/course";
import { notFound } from "next/navigation";
import ModuleAccordion from "@/components/main/course/module-accordion";

export default async function CoursePage({
                                           params,
                                         }: {
  params: Promise<{ courseId: string }>;
}) {
  // 1) Await the params promise…
  const { courseId } = await params;
  
  // 2) Fetch your data
  const course = await getCourseById(courseId);
  console.log(course);
  // 3) If nothing is found, throw a 404
  if (!course) notFound();
  
  const courseDetails = course.course;
  
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">{courseDetails.title}</h1>
      <p className="text-lg text-gray-300">{courseDetails.description}</p>
      <div className="mt-4 p-4 h-screen bg-zinc-900 rounded-lg">
        {courseDetails.modules.map((module) =>
          <ModuleAccordion module={module} />
        )}
      </div>
    </div>
  );
}