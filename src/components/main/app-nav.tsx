import Logo from "@/components/Logo";
import { getUser } from "@/lib/actions/auth";
import ProfileDropdown from "@/components/main/profile-dropdown";

export default async function AppNav() {
  const user = await getUser();
  return (
    <header className="w-full p-4">
      <nav className="flex items-center justify-between">
        <Logo href="/dashboard" />
        <ul className="flex gap-8 items-center">
          <li>
            <ProfileDropdown user={user} />
          </li>
        </ul>
      </nav>
    </header>
  );
}
