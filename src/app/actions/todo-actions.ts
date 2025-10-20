"use server";

var TODOS: string[] = [];

export const createTodo = async (todo: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  TODOS.push(todo);
  return TODOS;
};

export const getTodos = async () => {
  return TODOS;
};
