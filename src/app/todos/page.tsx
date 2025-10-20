"use client";

import { QueryClient, useMutation, useQuery } from "react-query";
import { createTodo, getTodos } from "../actions/todo-actions";
import { useState } from "react";
import { queryClient } from "../config/ReactQueryProvider";

export default function TodoPage() {
  const [todoInput, setTodoInput] = useState("");
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: () => getTodos(),
  });

  const createTodoMutation = useMutation({
    mutationFn: async () => {
      if (todoInput === "") throw new Error("TODO를 입력해주세요!");
      return createTodo(todoInput);
    },
    onSuccess: (TODOS) => {
      console.log("success");
      console.log(TODOS);
      // todosQuery.refetch();
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: (error: any) => {
      alert(error.message);
    },
  });

  return (
    <div>
      <h1>Todos</h1>
      <input
        type="text"
        value={todoInput}
        onChange={(e) => setTodoInput(e.target.value)}
      />
      <button onClick={() => createTodoMutation.mutate()}>
        {createTodoMutation.isLoading ? "생성중..." : "투두 생성"}
      </button>
      <br />
      {todosQuery.isLoading && <div>Loading...</div>}
      {todosQuery.data &&
        todosQuery.data.map((todo, index) => <div key={index}>{todo}</div>)}
    </div>
  );
}
