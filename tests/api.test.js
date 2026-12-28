// 화면의 API 호출(js/api.js) 테스트 — 진짜 서버 대신 «가짜 fetch»를 넣고,
// 함수마다 어떤 Method · 주소 · 본문으로 요청하는지만 본다. 서버가 없어도 돈다.
// 실행: node --test   (Node만 있으면 된다 — 설치할 패키지 없음)

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { API_BASE } from "../js/config.js";
import { createTodo, deleteTodo, listTodos, setCompleted, updateTitle } from "../js/api.js";

let calls = [];
let nextStatus = null; // 다음 응답의 상태 코드를 바꾸고 싶을 때

// 가짜 fetch — 요청을 기록하고, Method에 맞는 그럴듯한 응답을 돌려준다
globalThis.fetch = async (url, options = {}) => {
  const method = (options.method || "GET").toUpperCase();
  calls.push({ url: String(url), method, headers: new Headers(options.headers), body: options.body });
  const status = nextStatus ?? (method === "POST" ? 201 : method === "DELETE" ? 204 : 200);
  nextStatus = null;
  if (status === 204) return new Response(null, { status });
  const body = status >= 400 ? { detail: "실패" } : method === "GET" ? [] : { id: 3, title: "공부하기", completed: false, created_at: "2026-11-30T19:00:00" };
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
};

beforeEach(() => {
  calls = [];
});

const last = () => calls.at(-1);
const sentJson = () => JSON.parse(last().body);
const isJson = () => (last().headers.get("content-type") || "").includes("application/json");

test("마감일 등록 → POST /todos, 본문 {title, due_date}", async () => {
  await createTodo("공부하기", "2027-01-15");
  assert.equal(last().method, "POST");
  assert.equal(last().url, `${API_BASE}/todos`);
  assert.ok(isJson());
  assert.deepEqual(sentJson(), { title: "공부하기", due_date: "2027-01-15" });
});

test("날짜 입력이 비어 있으면 due_date 생략", async () => {
  await createTodo("공부하기", "");
  assert.deepEqual(sentJson(), { title: "공부하기" });
});

test("목록 — GET /todos", async () => {
  assert.deepEqual(await listTodos(), []);
  assert.equal(last().method, "GET");
  assert.equal(last().url, `${API_BASE}/todos`);
});

test("등록 — POST /todos, 본문 {title}", async () => {
  await createTodo("공부하기");
  assert.equal(last().method, "POST");
  assert.equal(last().url, `${API_BASE}/todos`);
  assert.ok(isJson(), "Content-Type: application/json 헤더가 없다");
  assert.deepEqual(sentJson(), { title: "공부하기" });
});

test("제목 수정 — PATCH /todos/{id}, 본문 {title}", async () => {
  await updateTitle(3, "복습하기");
  assert.equal(last().method, "PATCH");
  assert.equal(last().url, `${API_BASE}/todos/3`);
  assert.ok(isJson(), "Content-Type: application/json 헤더가 없다");
  assert.deepEqual(sentJson(), { title: "복습하기" });
});

test("완료 변경 — PATCH /todos/{id}, 본문 {completed}", async () => {
  await setCompleted(3, true);
  assert.equal(last().method, "PATCH");
  assert.equal(last().url, `${API_BASE}/todos/3`);
  assert.ok(isJson(), "Content-Type: application/json 헤더가 없다");
  assert.deepEqual(sentJson(), { completed: true });
});

test("삭제 — DELETE /todos/{id}, 본문 없음", async () => {
  assert.equal(await deleteTodo(3), null);
  assert.equal(last().method, "DELETE");
  assert.equal(last().url, `${API_BASE}/todos/3`);
  assert.equal(last().body, undefined);
});

test("실패 응답(400)은 오류로 던져 화면에 보이게 한다", async () => {
  nextStatus = 400;
  await assert.rejects(createTodo("   "), /400/);
});
