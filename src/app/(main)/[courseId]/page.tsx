export default function CoursePage({params}: any){
  const courseId = params.courseId;
  
  return(
    <>
      <h1>Course Page</h1>
      <p>Course: {courseId}</p>
    </>
  )
  
}