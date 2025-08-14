import Counter from "@/component/lesson01/Counter";
import Link from "next/link";

export default function Home() {


  return (
    <section>
      <Link href="/">◀main</Link>

      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <Counter />
      </div>
    </section>
  );
}

