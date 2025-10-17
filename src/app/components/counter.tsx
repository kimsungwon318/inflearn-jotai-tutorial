"use client";

import { useAtom } from "jotai";
import React from "react";
import { counterAtom } from "../config/atoms";

const Counter = () => {
  const [count, setCount] = useAtom(counterAtom);
  return (
    <button onClick={() => setCount((c) => c + 1)}>Increment: {count}</button>
  );
};

export default Counter;
