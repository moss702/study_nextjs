"use client"; //클라이언트 컴포넌트 명시 선언
import {useState} from "react";

export default function Counter() {

  const [n, setN] = useState(0);

  return (
      <div className="mt-6 flex items-center gap-3">
        <button className="px-3 py-2 rounded bg-violet-300 hover:bg-violet-400" onClick={() => setN(n - 1)}> - </button>
        <span className="min-w-10 text-center text-lg font-semibold"> {n} </span>
        <button className="px-3 py-2 rounded bg-red-300 hover:bg-red-400" onClick={() => setN(n + 1)}> + </button>
      </div>
  )
}