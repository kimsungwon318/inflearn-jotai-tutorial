"use client";
import Counter from "./components/counter";
import { useAtom, useAtomValue } from "jotai";
import { counterAtom } from "./config/atoms";

export default function Home() {
  const aa = useAtomValue(counterAtom);
  return (
    <div>
      <Counter />
      <div>
        <p>Count: {aa}</p>
      </div>
    </div>
  );
}
