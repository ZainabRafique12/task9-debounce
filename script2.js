// Get elements from DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalTasks = document.getElementById('totalTasks');
const emptyState = document.getElementById('emptyState');

// Load tasks from localStorage when page loads
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Initialize the app
function init() {
    renderTasks();
    updateStats();
}

// Add task function
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        // Add shake animation to input if empty
        taskInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            taskInput.style.animation = '';
        }, 500);
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        createdAt: new Date().toISOString()
    };

    // Add to tasks array
    tasks.unshift(task); // Add at the beginning
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Clear input
    taskInput.value = '';
    
    // Re-render tasks
    renderTasks();
    updateStats();
}

// Delete task function
function deleteTask(id) {
    // Filter out the task with matching id
    tasks = tasks.filter(task => task.id !== id);
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Re-render tasks
    renderTasks();
    updateStats();
}

// Render all tasks
function renderTasks() {
    // Clear the list
    taskList.innerHTML = '';
    
    // Check if tasks array is empty
    if (tasks.length === 0) {
        emptyState.classList.add('show');
        taskList.style.display = 'none';
    } else {
        emptyState.classList.remove('show');
        taskList.style.display = 'block';
        
        // Loop through tasks and create list items
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <span class="task-text">${escapeHtml(task.text)}</span>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            `;
            taskList.appendChild(li);
        });
    }
}

// Update statistics
function updateStats() {
    const count = tasks.length;
    totalTasks.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
}

// Save tasks to localStorage
function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event Listeners
addBtn.addEventListener('click', addTask);

// Add task on Enter key press
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Add shake animation style dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Initialize the app when page loads
init();