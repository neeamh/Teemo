import NavBar from "@/components/marketing/nav-bar";

export default function marketingLayout({children}:{children:React.ReactNode})  {
  
  return (
    <>
      <NavBar />
      {children}
    </>
  );
}