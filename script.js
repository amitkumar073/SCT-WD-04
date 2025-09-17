        // Task management system
        let tasks = [];
        let currentFilter = 'all';
        let editingTaskId = null;

        // Initialize app
        document.addEventListener('DOMContentLoaded', () => {
            loadTasks();
            setDefaultDateTime();
            updateDisplay();
            
            // Event listeners
            document.getElementById('taskForm').addEventListener('submit', addTask);
            
            // Filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    currentFilter = e.target.dataset.filter;
                    updateDisplay();
                });
            });
        });

        // Set default date and time to current
        function setDefaultDateTime() {
            const now = new Date();
            const date = now.toISOString().split('T')[0];
            const time = now.toTimeString().slice(0, 5);
            document.getElementById('taskDate').value = date;
            document.getElementById('taskTime').value = time;
        }

        // Load tasks from memory (in a real app, this would use localStorage)
        function loadTasks() {
            // Sample tasks for demonstration
            tasks = [
                {
                    id: Date.now(),
                    text: 'Welcome to TaskFlow! Click me to complete',
                    date: new Date().toISOString().split('T')[0],
                    time: '09:00',
                    completed: false
                }
            ];
        }

        // Add new task
        function addTask(e) {
            e.preventDefault();
            
            const taskText = document.getElementById('taskInput').value;
            const taskDate = document.getElementById('taskDate').value;
            const taskTime = document.getElementById('taskTime').value;
            
            const newTask = {
                id: Date.now(),
                text: taskText,
                date: taskDate,
                time: taskTime,
                completed: false
            };
            
            tasks.unshift(newTask);
            
            // Reset form
            document.getElementById('taskForm').reset();
            setDefaultDateTime();
            
            updateDisplay();
            
            // Animate new task
            setTimeout(() => {
                const newTaskElement = document.querySelector('.task-item');
                if (newTaskElement) {
                    newTaskElement.style.animation = 'slideInLeft 0.5s ease-out';
                }
            }, 10);
        }

        // Toggle task completion
        function toggleTask(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                updateDisplay();
            }
        }

        // Edit task
        function editTask(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                editingTaskId = id;
                document.getElementById('editTaskInput').value = task.text;
                document.getElementById('editTaskDate').value = task.date;
                document.getElementById('editTaskTime').value = task.time;
                document.getElementById('editModal').classList.add('active');
            }
        }

        // Save edited task
        function saveEdit() {
            if (editingTaskId) {
                const task = tasks.find(t => t.id === editingTaskId);
                if (task) {
                    task.text = document.getElementById('editTaskInput').value;
                    task.date = document.getElementById('editTaskDate').value;
                    task.time = document.getElementById('editTaskTime').value;
                    updateDisplay();
                    closeEditModal();
                }
            }
        }

        // Close edit modal
        function closeEditModal() {
            document.getElementById('editModal').classList.remove('active');
            editingTaskId = null;
        }

        // Delete task
        function deleteTask(id) {
            tasks = tasks.filter(t => t.id !== id);
            updateDisplay();
        }

        // Format date for display
        function formatDate(dateStr) {
            const date = new Date(dateStr);
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            if (dateStr === today.toISOString().split('T')[0]) {
                return 'Today';
            } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
                return 'Tomorrow';
            } else {
                const options = { month: 'short', day: 'numeric' };
                return date.toLocaleDateString('en-US', options);
            }
        }

        // Update display
        function updateDisplay() {
            const taskList = document.getElementById('taskList');
            const emptyState = document.getElementById('emptyState');
            
            // Filter tasks
            let filteredTasks = tasks;
            if (currentFilter === 'active') {
                filteredTasks = tasks.filter(t => !t.completed);
            } else if (currentFilter === 'completed') {
                filteredTasks = tasks.filter(t => t.completed);
            }
            
            // Display tasks or empty state
            if (filteredTasks.length === 0) {
                taskList.style.display = 'none';
                emptyState.style.display = 'block';
            } else {
                taskList.style.display = 'grid';
                emptyState.style.display = 'none';
                
                taskList.innerHTML = filteredTasks.map(task => `
                    <div class="task-item ${task.completed ? 'completed' : ''}">
                        <div class="task-checkbox" onclick="toggleTask(${task.id})"></div>
                        <div class="task-content">
                            <div class="task-title">${task.text}</div>
                            <div class="task-meta">
                                <span>📅 ${formatDate(task.date)}</span>
                                <span>⏰ ${task.time}</span>
                            </div>
                        </div>
                        <div class="task-actions">
                            <button class="btn-action btn-edit" onclick="editTask(${task.id})">✏️</button>
                            <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">🗑️</button>
                        </div>
                    </div>
                `).join('');
            }
            
            // Update statistics
            updateStats();
        }

        // Update statistics
        function updateStats() {
            const today = new Date().toISOString().split('T')[0];
            const totalTasks = tasks.length;
            const activeTasks = tasks.filter(t => !t.completed).length;
            const completedTasks = tasks.filter(t => t.completed).length;
            const todayTasks = tasks.filter(t => t.date === today && !t.completed).length;
            
            document.getElementById('totalTasks').textContent = totalTasks;
            document.getElementById('activeTasks').textContent = activeTasks;
            document.getElementById('completedTasks').textContent = completedTasks;
            document.getElementById('todayTasks').textContent = todayTasks;
        }

        // Close modal when clicking outside
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                closeEditModal();
            }
        });
