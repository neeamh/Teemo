import Logo from "@/components/Logo";
import Link from "next/link";

export default function AppNav() {
  return (
    <header className="w-full p-4 border-b border-gray-200">
      <nav className="flex items-center justify-between">
        <Logo/>
        <ul className="flex gap-8">
          <li><Link href="/sign-in">Sign In</Link></li>
          <li><Link href="/register">Register</Link></li>
        </ul>
      </nav>
    </header>
  );
}