// Grab DOM elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add task on button click
addButton.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a valid task.");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.classList.add("task-item");

  // Task text
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.innerText = text;
  li.appendChild(span);

  // Buttons container
  const btnContainer = document.createElement("div");
  btnContainer.classList.add("task-buttons");

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.classList.add("complete-btn");
  completeBtn.innerText = "Complete";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });
  btnContainer.appendChild(completeBtn);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerText = "Delete";
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });
  btnContainer.appendChild(deleteBtn);

  li.appendChild(btnContainer);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
  taskInput.focus();
});