import { deleteTodo, setCompleted, updateTitle } from "../lib/api";
import type { Todo } from "../lib/api";

type TodoItemProps = {
  todo: Todo;
  run: (action: () => Promise<unknown>) => Promise<void>;
};

export default function TodoItem({ todo, run }: TodoItemProps) {
  function edit() {
    const next = window.prompt("새 제목", todo.title);
    if (next !== null) void run(() => updateTitle(todo.id, next));
  }

  return (
    <li className={todo.completed ? "done" : undefined}>
      <input
        type="checkbox"
        defaultChecked={todo.completed}
        onChange={(event) => {
          const completed = event.currentTarget.checked;
          void run(() => setCompleted(todo.id, completed));
        }}
      />
      <span>{todo.title}</span>
      {todo.due_date && <time dateTime={todo.due_date}>마감일 {todo.due_date}</time>}
      <button className="ghost" onClick={edit}>수정</button>
      <button className="ghost" onClick={() => void run(() => deleteTodo(todo.id))}>삭제</button>
    </li>
  );
}
