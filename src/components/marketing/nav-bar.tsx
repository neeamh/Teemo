import Link from "next/link";
import Logo from "@/components/Logo";
import { auth } from "@/auth";
import Image from "next/image";
export default async function NavBar() {
  const session = await auth();
  let user;
  if (session) {
    user = session.user;
  }

  return (
    <header className="w-full p-4 border-b border-gray-200">
      <nav className="flex w-full items-center">
        <div className="w-1/3">
          <Logo />
        </div>
        <ul className=" w-1/3 flex gap-16 justify-center">
          <li>
            <Link href="/pricing">Pricing</Link>
          </li>
          <li>
            <Link href="/about-us">About Us</Link>
          </li>
          <li>
            <Link href="/contact-us">Contact Us</Link>
          </li>
        </ul>
        <ul className=" w-1/3 flex justify-end gap-8">
          {user ? (
            <li>
              <Link href="/dashboard">
                <Image
                  src={user.image as string}
                  alt={user.name as string}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link href="/sign-in">Sign In</Link>
              </li>
              <li>
                <Link href="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
