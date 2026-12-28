import {
  createTodo,
  deleteTodo,
  listTodos,
  setCompleted,
  updateTitle
} from "./api.js";

const list = document.getElementById("list");
const errorBox = document.getElementById("error");

function render(todos) {
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("done");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = todo.completed;
    box.onchange = () => run(() => setCompleted(todo.id, box.checked));

    const title = document.createElement("span");
    title.textContent = todo.title;

    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.textContent = "수정";
    edit.onclick = () => {
      const next = prompt("새 제목", todo.title);
      if (next !== null) run(() => updateTitle(todo.id, next));
    };

    const del = document.createElement("button");
    del.className = "ghost";
    del.textContent = "삭제";
    del.onclick = () => run(() => deleteTodo(todo.id));

    li.append(box, title);
    if (todo.due_date) {
      const dueDate = document.createElement("time");
      dueDate.dateTime = todo.due_date;
      dueDate.textContent = `마감일 ${todo.due_date}`;
      li.append(dueDate);
    }
    li.append(edit, del);
    list.append(li);
  }
}

async function load() {
  render(await listTodos());
}

// 요청을 보내고, 성공하면 목록을 다시 불러오고, 실패하면 오류를 보여 준다
async function run(action) {
  errorBox.textContent = "";
  try {
    await action();
    await load();
  } catch (e) {
    errorBox.textContent = e.message;
  }
}

document.getElementById("new-form").onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById("new-title");
  const dueDate = document.getElementById("new-due-date");
  run(async () => {
    await createTodo(input.value, dueDate.value);
    input.value = "";
    dueDate.value = "";
  });
};

run(() => Promise.resolve());
