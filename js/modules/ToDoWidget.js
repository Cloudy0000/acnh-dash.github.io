import UIComponent from './UIComponent.js';

class ToDoWidget extends UIComponent {
    constructor(config = {}) {
        super(config.title || 'Список дел', `todo-${Date.now()}`);
        
        // Данные хранятся как свойство конкретного экземпляра класса
        this._tasks = config.tasks || []; 
    }

    // Метод добавления: меняем данные в свойстве и перерисовываем
    _addTask(text) {
        if (text.trim()) {
            this._tasks.push({
                id: Date.now(),
                text: text.trim(),
                completed: false
            });
            this.updateUI();
        }
    }

    // Метод переключения статуса в массиве
    _toggleTask(id) {
        const task = this._tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.updateUI();
        }
    }

    // Метод удаления из массива
    _removeTask(id) {
        this._tasks = this._tasks.filter(task => task.id !== id);
        this.updateUI();
    }

    updateUI() {
        const listContainer = this._element.querySelector('.task-list');
        if (!listContainer) return;

        // Отрисовка строго на основе данных из this._tasks
        // Добавляем классы-маркеры для делегирования событий
        listContainer.innerHTML = this._tasks.map(task => `
            <li class="task-item">
                <button class="check-btn ${task.completed ? 'active' : ''}" data-id="${task.id}"></button>
                <span class="task-text ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    ${task.text}
                </span>
                <button class="delete-task" data-id="${task.id}">&times;</button>
            </li>
        `).join('');

        // ОБРАБОТЧИКИ СОБЫТИЙ В ЦИКЛЕ УДАЛЕНЫ (заменены делегированием в render)
    }

    render() {
        this._element = document.createElement('div');
        this._element.className = 'widget todo-widget';
        this._element.setAttribute('draggable', 'true');

        this._element.innerHTML = `
            <div class="widget-header">
                <span>${this.title}</span>
                <button class="remove-btn" title="Удалить виджет">&minus;</button>
            </div>
            <div class="todo-content">
                <div class="todo-input-group" style="display: flex; gap: 8px; margin-bottom: 15px;">
                    <input type="text" class="task-input" placeholder="Новая задача..." style="flex-grow: 1;">
                    <button class="add-task-btn" style="background: #eeab8a; color: white; border: none; border-radius: 4px; padding: 0 12px; cursor: pointer;">+</button>
                </div>
                <ul class="task-list"></ul>
            </div>
        `;

        const input = this._element.querySelector('.task-input');
        const addBtn = this._element.querySelector('.add-task-btn');

        // Делегирование событий: один слушатель на весь элемент виджета
        this._element.addEventListener('click', (e) => {
            const target = e.target;
            const id = Number(target.dataset.id);

            // Обработка клика по кнопке удаления виджета
            if (target.classList.contains('remove-btn')) {
                e.stopPropagation();
                this._element.remove();
                return;
            }

            // Обработка клика по кнопке добавления задачи
            if (target.classList.contains('add-task-btn')) {
                this._addTask(input.value);
                input.value = '';
                return;
            }

            // Делегирование для элементов списка задач
            if (id) {
                if (target.classList.contains('check-btn') || target.classList.contains('task-text')) {
                    this._toggleTask(id);
                } else if (target.classList.contains('delete-task')) {
                    this._removeTask(id);
                }
            }
        });

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this._addTask(input.value);
                input.value = '';
            }
        });

        this.updateUI();
        return this._element;
    }
}

export default ToDoWidget;