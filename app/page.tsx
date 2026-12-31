"use client";

import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import TodoItem from "../components/TodoItem";
import { createTodo, listTodos } from "../lib/api";
import type { Todo } from "../lib/api";

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

export default function Home() {
  const [{ todos, revision }, setList] = useState<{ todos: Todo[]; revision: number }>({
    todos: [],
    revision: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    listTodos().then(
      (todos) => {
        if (active) setList((list) => ({ ...list, todos }));
      },
      (error: unknown) => {
        if (active) setError(errorMessage(error));
      },
    );
    return () => { active = false; };
  }, []);

  async function run(action: () => Promise<unknown>) {
    setError("");
    try {
      await action();
      const todos = await listTodos();
      setList((list) => ({ todos, revision: list.revision + 1 }));
    } catch (error) {
      setError(errorMessage(error));
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    void run(async () => {
      await createTodo(String(fields.get("title")), String(fields.get("due_date")));
      form.reset();
    });
  }

  return (
    <>
      <h1>TODO</h1>
      <form id="new-form" onSubmit={submit}>
        <input id="new-title" name="title" type="text" placeholder="할 일을 입력하세요" autoComplete="off" />
        <input id="new-due-date" name="due_date" type="date" aria-label="마감일" />
        <button type="submit">등록</button>
      </form>
      <p id="error">{error}</p>
      <ul id="list">
        {todos.map((todo) => <TodoItem key={`${revision}:${todo.id}`} todo={todo} run={run} />)}
      </ul>
    </>
  );
}
