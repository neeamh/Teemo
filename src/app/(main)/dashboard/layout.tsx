export default function DashboardLayout({children, courses, createCourse}: {children: React.ReactNode,  courses: React.ReactNode, createCourse:React.ReactNode}){
  return(
    <>
      {children}
      <div className="flex gap-4 w-full overflow-hidden">
        <div className="flex-1/2">
          {courses}
        </div>
        <div className="flex-1/2">
          {createCourse}
        </div>
      </div>
    </>
  );
}