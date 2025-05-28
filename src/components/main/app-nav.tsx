import Logo from "@/components/Logo";
import {getUser} from "@/lib/actions/auth";
import ProfileDropdown from "@/components/main/profile-dropdown";

export default async function AppNav() {
  const user = await getUser();
  return (
    <header className="w-full p-4 border-b border-gray-200">
      <nav className="flex items-center justify-between">
        <Logo href="/dashboard" />
        <ul className="flex gap-8 items-center">
          <li>
           <ProfileDropdown user={user} />
            {/*<img src={user.image as string} alt={user.name as string} width={40} height={40} className="rounded-full" />*/}
          </li>
        </ul>
      </nav>
    </header>
  );
}