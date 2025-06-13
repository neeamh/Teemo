import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href}>
      <h1 className="font-bold text-2xl text-yellow-400 uppercase tracking-widest">
        Teemo
      </h1>
    </Link>
  );
}
