import {getUser} from "@/lib/actions/auth";

export default async function DashboardPage() {
  const { name } = await getUser();
  
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome back {name}!</h1>
    </div>
  );
}