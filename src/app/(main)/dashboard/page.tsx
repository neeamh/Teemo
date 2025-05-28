import {getUser} from "@/lib/actions/auth";

export default async function DashboardPage() {
  const { name } = await getUser();
  
  return (
    <div>
      User name: {name}
    </div>
  );
}