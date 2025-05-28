import { getCourseById } from "@/lib/actions/course";
import { notFound } from "next/navigation";

export default async function CoursePage({ params }: { params: { courseId: string } }) {
  const { courseId } = params;
  const course = await getCourseById(courseId);
  
  if (!course) notFound();
  const courseDetails = course.course
  
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">{courseDetails.title}</h1>
      <p className="text-lg text-gray-300">{courseDetails.description}</p>
      <p className="mt-4 text-sm text-gray-500">Course ID: {courseId}</p>
    </div>
  );
}