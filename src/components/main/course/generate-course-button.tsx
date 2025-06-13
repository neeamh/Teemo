"use client";
import { useRouter } from "next/navigation";

export default function GenerateCourseButton() {
  const router = useRouter();
  function handleGenerate() {
    router.push("/create");
  }

  return (
    <button
      onClick={handleGenerate}
      className="bg-linear-65 from-purple-400 to-pink-400 px-4 py-2 rounded-xl text-white tracking-widest font-bold hover:bg-linear-90 hover:from-blue-400 hover:to-orange-300 transition cursor-pointer uppercase"
    >
      Generate
    </button>
  );
}
