import { API_BASE } from "./config.js";

async function check(res, label) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${label} → ${res.status} ${text}`);
  }
  return res.status === 204 ? null : res.json();
}

// 목록 조회
export async function listTodos() {
  const res = await fetch(`${API_BASE}/todos`);
  return check(res, "GET /todos");
}

// 등록
export async function createTodo(title, dueDate) {
  const body = { title };
  if (dueDate) body.due_date = dueDate;
  const res = await fetch(`${API_BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return check(res, "POST /todos");
}

// 제목 수정
export async function updateTitle(id, title) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return check(res, `PATCH /todos/${id}`);
}

// 완료 변경
export async function setCompleted(id, completed) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  return check(res, `PATCH /todos/${id}`);
}

// 삭제
export async function deleteTodo(id) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "DELETE",
  });
  return check(res, "DELETE /todos");
}
