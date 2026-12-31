export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
  due_date?: string | null;
  priority?: "low" | "normal" | "high";
};

function todosUrl(id?: number) {
  const base = process.env.NEXT_PUBLIC_API_BASE;
  if (!base) throw new Error("NEXT_PUBLIC_API_BASE 환경변수가 필요합니다.");
  const url = `${base}/todos`;
  return id === undefined ? url : `${url}/${id}`;
}

async function check(response: Response, label: string) {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${label} → ${response.status} ${text}`);
  }
  return response;
}

export async function listTodos(): Promise<Todo[]> {
  const response = await check(await fetch(todosUrl()), "GET /todos");
  return response.json();
}

export async function createTodo(title: string, dueDate?: string): Promise<Todo> {
  const body = { title, ...(dueDate && { due_date: dueDate }) };
  const response = await check(await fetch(todosUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }), "POST /todos");
  return response.json();
}

async function patchTodo(id: number, body: Partial<Pick<Todo, "title" | "completed">>): Promise<Todo> {
  const response = await check(await fetch(todosUrl(id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }), `PATCH /todos/${id}`);
  return response.json();
}

export function updateTitle(id: number, title: string) {
  return patchTodo(id, { title });
}

export function setCompleted(id: number, completed: boolean) {
  return patchTodo(id, { completed });
}

export async function deleteTodo(id: number): Promise<null> {
  await check(await fetch(todosUrl(id), { method: "DELETE" }), "DELETE /todos");
  return null;
}
