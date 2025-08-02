const categoryInput = document.getElementById("categoryInput");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const saveButton = document.getElementById("manualSaveBtn");
const downloadButton = document.getElementById("downloadBtn");
const taskList = document.getElementById("taskList");

// Load from localStorage
let tasks = JSON.parse(localStorage.getItem("manualTasks")) || [];

// Save to localStorage
function saveToStorage() {
  localStorage.setItem("manualTasks", JSON.stringify(tasks));
  alert("✅ Tasks saved successfully!");
}

// Render tasks to DOM
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((category, catIndex) => {
    const categoryDiv = document.createElement("div");
    categoryDiv.className = "category";

    categoryDiv.innerHTML = `
      <h3>
        ${category.name}
        <button class="delete-btn" onclick="deleteCategory(${catIndex})">Delete</button>
      </h3>
      <ul class="subtask-list" id="subtasks-${catIndex}"></ul>
      <div class="add-subtask">
        <input type="text" placeholder="Add subtask..." id="subtaskInput-${catIndex}" />
        <button onclick="addSubtask(${catIndex})">Add</button>
      </div>
    `;

    taskList.appendChild(categoryDiv);

    const subtaskList = document.getElementById(`subtasks-${catIndex}`);
    category.subtasks.forEach((subtask, subIndex) => {
      const li = document.createElement("li");
      li.className = "subtask-item";
      if (subtask.completed) li.classList.add("completed");

      li.innerHTML = `
        <span>${subtask.text}</span>
        <div>
          <button class="complete-btn" onclick="toggleComplete(${catIndex}, ${subIndex})">✔</button>
          <button class="delete-btn" onclick="deleteSubtask(${catIndex}, ${subIndex})">✖</button>
        </div>
      `;

      subtaskList.appendChild(li);
    });
  });
}

// Add category
addCategoryBtn.addEventListener("click", () => {
  const name = categoryInput.value.trim();
  if (name !== "") {
    tasks.push({ name, subtasks: [] });
    categoryInput.value = "";
    renderTasks();
  }
});

// Add subtask
function addSubtask(catIndex) {
  const input = document.getElementById(`subtaskInput-${catIndex}`);
  const text = input.value.trim();
  if (text !== "") {
    tasks[catIndex].subtasks.push({ text, completed: false });
    input.value = "";
    renderTasks();
  }
}

// Toggle subtask complete
function toggleComplete(catIndex, subIndex) {
  const subtask = tasks[catIndex].subtasks[subIndex];
  subtask.completed = !subtask.completed;
  renderTasks();
}

// Delete subtask
function deleteSubtask(catIndex, subIndex) {
  tasks[catIndex].subtasks.splice(subIndex, 1);
  renderTasks();
}

// Delete category
function deleteCategory(catIndex) {
  tasks.splice(catIndex, 1);
  renderTasks();
}

// Manual Save Button
saveButton.addEventListener("click", saveToStorage);

// Download JSON file to disk
downloadButton.addEventListener("click", () => {
  const fileData = JSON.stringify(tasks, null, 2);
  const blob = new Blob([fileData], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "tasks.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// Initial load
renderTasks();
