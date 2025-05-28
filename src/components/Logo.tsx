import Link from "next/link";

export default function Logo({href="/"}:{href?:string}) {
  return(
    <Link href={href}>
      <h1>Logo</h1>
    </Link>
  );
}