(() => {
  const STORAGE_KEY = "todo.tasks.v1";

  const input = document.getElementById("task-input");
  const addBtn = document.getElementById("add-btn");
  const listEl = document.getElementById("task-list");
  const statsEl = document.getElementById("stats");

  function load() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  }

  function save(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function createTask(title) {
    return {
      id: Date.now().toString(),
      title: title.trim(),
      completed: false
    };
  }

  function render(tasks) {
    listEl.innerHTML = "";
    if (tasks.length === 0) {
      listEl.innerHTML = `<div class="empty">No tasks yet. Add your first one above.</div>`;
      statsEl.textContent = "0 tasks";
      return;
    }

    const completed = tasks.filter(t => t.completed).length;
    statsEl.textContent = `${tasks.length} tasks • ${completed} completed`;

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = "task-item";
      li.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <p class="task-title ${task.completed ? "completed" : ""}">${task.title}</p>
        <div class="task-actions">
          <button class="btn-icon btn-complete">${task.completed ? "✓" : "○"}</button>
          <button class="btn-icon btn-delete">✕</button>
        </div>
      `;
      listEl.appendChild(li);

      
      li.querySelector("input").addEventListener("change", () => {
        task.completed = !task.completed;
        save(tasks);
        render(tasks);
      });

    
      li.querySelector(".btn-complete").addEventListener("click", () => {
        task.completed = !task.completed;
        save(tasks);
        render(tasks);
      });

      
      li.querySelector(".btn-delete").addEventListener("click", () => {
        tasks.splice(tasks.indexOf(task), 1);
        save(tasks);
        render(tasks);
      });
    });
  }

  let tasks = load();
  render(tasks);

  function addTask() {
    const title = input.value.trim();
    if (!title) return;
    tasks.unshift(createTask(title));
    save(tasks);
    render(tasks);
    input.value = "";
    input.focus();
  }

  addBtn.addEventListener("click", addTask);
  input.addEventListener("keydown", e => e.key === "Enter" && addTask());
})();
