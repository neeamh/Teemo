import AppNav from "@/components/main/app-nav";

export default function AppLayout({children} : {children:React.ReactNode}) {
  
  return (
    <>
      <AppNav />
      {children}
    </>
  );
}