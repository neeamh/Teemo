import CourseCard from "@/components/main/course/course-card";
import {getCourses} from "@/lib/actions/course";
import {Course} from "@/types/course";

export default async function CoursesPage() {
  //fetch current user
  //fetch array of courses using user.email
  //map courses array with CourseCards
  const courses: Course[] = await getCourses();
  
  return(
    <>
      <h1 className="text-2xl font-bold mb-4">Courses</h1>
      <div className= "grid grid-cols-1 gap-4">
        {courses.map((course : any) => (
          <CourseCard key={course._id} courseObj={course} />
        ))}
      </div>
    </>
  );
}