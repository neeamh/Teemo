import Link from "next/link";
import Logo from "@/components/Logo";
import { auth } from "@/auth";

export default async function NavBar() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <nav className="flex w-full items-center max-w-7xl mx-auto px-6 py-3">
        <div className="flex-1">
          <Logo />
        </div>
        <ul className="hidden md:flex gap-10 justify-center flex-1">
          <li>
            <Link
              href="/pricing"
              className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="/about-us"
              className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact-us"
              className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
        <ul className="flex justify-end flex-1 gap-3 items-center">
          {user ? (
            <li>
              <Link
                href="/courses"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors text-sm font-medium text-white"
              >
                <img
                  src={user.image as string}
                  alt={user.name as string}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                Dashboard
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link
                  href="/sign-in"
                  className="text-zinc-400 hover:text-white text-sm font-medium transition-colors px-3 py-1.5"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-zinc-900 font-bold rounded-lg text-sm transition-colors"
                >
                  Get Started
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
