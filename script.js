// script.js — handles DOM, validation, event handling, and UI updates

function renderTasks() {
  // Update counts
  const active = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;
  if (typeof activeCount !== 'undefined') activeCount.textContent = active;
  if (typeof completedCount !== 'undefined') completedCount.textContent = completed;

  // build list
  taskList.innerHTML = '';
  const visible = tasks.filter(t => {
    if (currentFilter === 'active') return !t.completed;
    if (currentFilter === 'completed') return t.completed;
    return true;
  });

  if (visible.length === 0) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = '<div class="task-left"><span class="task-title">No tasks yet</span></div>';
    taskList.appendChild(li);
    return;
  }

  visible.forEach(t => {
    const li = document.createElement('li');
    li.className = 'task-item' + (t.completed ? ' completed' : '');
    li.dataset.id = t.id;

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" class="task-check" ${t.completed ? 'checked' : ''} aria-label="mark task" />
        <div>
          <div class="task-title">${escapeHtml(t.title)}</div>
          ${t.due ? `<div class="task-due">Due: ${t.due}</div>` : ''}
        </div>
      </div>
      <div class="task-actions">
        <button class="icon-btn edit-btn" title="Edit">✏️</button>
        <button class="icon-btn delete-btn" title="Delete">🗑️</button>
      </div>
    `;

    // Attach event handlers for this item
    const check = li.querySelector('.task-check');
    const editBtn = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    if (check) check.addEventListener('change', () => toggleComplete(t.id));
    if (deleteBtn) deleteBtn.addEventListener('click', () => deleteTask(t.id));
    if (editBtn) editBtn.addEventListener('click', () => editTask(t.id));

    taskList.appendChild(li);
  });
}

// Toggle complete state
function toggleComplete(id) {
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  t.completed = !t.completed;
  saveAndRender();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter(x => x.id !== id);
  saveAndRender();
}

// Edit a task inline via prompt (simple but demonstrates DOM + validation)
function editTask(id) {
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  const newTitle = prompt('Edit task title:', t.title);
  if (newTitle === null) return; // cancelled
  const trimmedTitle = newTitle.trim();
  if (trimmedTitle === '') {
    alert('Task title cannot be empty.');
    return;
  }
  t.title = trimmedTitle;
  saveAndRender();
}

// Expose renderTasks to be used by other modules
// Call `renderTasks()` (or `saveAndRender()`) elsewhere as required.