import {logout} from "@/lib/actions/auth";

export default function LogoutButton({className, children} : {className?: string, children: React.ReactNode}) {
  return(
    <form action={logout} method="POST">
      <button type="submit" className={className}>{children}</button>
    </form>
  );
}