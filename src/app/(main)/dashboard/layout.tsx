export default function DashboardLayout({
  children,
  courses,
}: {
  children: React.ReactNode;
  courses: React.ReactNode;
}) {
  return (
    <>
      {children}
      <div className="">{courses}</div>
    </>
  );
}
