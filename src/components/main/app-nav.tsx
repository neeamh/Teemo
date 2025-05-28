import Logo from "@/components/Logo";
import LogoutButton from "@/components/ui/LogoutButton";
import {getUser} from "@/lib/actions/auth";

export default async function AppNav() {
  const { image, name } = await getUser();
  
  return (
    <header className="w-full p-4 border-b border-gray-200">
      <nav className="flex items-center justify-between">
        <Logo href="/dashboard" />
        <ul className="flex gap-8 items-center">
          <li>
            <LogoutButton>Logout</LogoutButton>
          </li>
          <li>
            <img src={image} alt={name} width={40} height={40} className="rounded-full" />
          </li>
        </ul>
      </nav>
    </header>
  );
}