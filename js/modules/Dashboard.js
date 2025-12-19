import UIComponent from './UIComponent.js';
import ToDoWidget from './ToDoWidget.js';
import QuoteWidget from './QuoteWidget.js';
import WeatherWidget from './WeatherWidget.js';
import OtherWidget from './OtherWidget.js';
import CatWidget from './CatWidget.js'; 
class Dashboard {
	
constructor(container) {
  this._widgets = [];
  this._container = container || document.getElementById('dashboard'); // Теперь использует переданный ID
  this._setupDragAndDrop();
}

    _setupDragAndDrop() {
    // Удалите лишние обработчики dragstart/dragend внутри этого метода, 
    // так как вы уже добавляете их индивидуально в методе addWidget.
    
    this._container.addEventListener('dragover', (e) => {
    e.preventDefault();
    const dragging = this._container.querySelector('.dragging');
    if (!dragging) return;

    const afterElement = this._getDragAfterElement(this._container, e.clientX, e.clientY);
    
    if (afterElement == null) {
        // Если мы в самом конце и элемент еще не последний — добавляем в конец
        if (this._container.lastElementChild !== dragging) {
            this._container.appendChild(dragging);
        }
    } else {
        // Если элемент еще не стоит перед этим соседом — вставляем
        if (dragging.nextElementSibling !== afterElement) {
            this._container.insertBefore(dragging, afterElement);
        }
    }
});
	
}

_getDragAfterElement(container, x, y) {
    const draggableElements = [...container.querySelectorAll('.widget:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        
        // Для Flexbox-сетки лучше всего работает проверка: 
        // находится ли курсор левее или выше центра элемента
        const isAfterX = x < box.left + box.width / 2;
        const isAfterY = y < box.top + box.height / 2;

        // Если курсор находится "до" середины элемента по обеим осям (или по главной)
        if (isAfterX && isAfterY) {
            const distance = Math.sqrt(Math.pow(x - box.left, 2) + Math.pow(y - box.top, 2));
            if (distance < closest.offset) {
                return { offset: distance, element: child };
            }
        }
        return closest;
    }, { offset: Number.POSITIVE_INFINITY }).element;
}
  
  /**
   * Добавляет новый виджет на панель
   * @param {string} widgetType - Тип виджета ('ToDoWidget', 'QuoteWidget' и т.д.)
   * @param {...any} args - Аргументы для конструктора виджета
   * @returns {number} ID добавленного виджета
   */
  addWidget(widgetType, ...args) {
  let widget;

  // Создаем экземпляр соответствующего класса виджета
  switch (widgetType) {
    case 'ToDoWidget':
      widget = new ToDoWidget(...args);
      break;
    case 'QuoteWidget':
      widget = new QuoteWidget(...args);
      break;
    case 'WeatherWidget':
      widget = new WeatherWidget(...args);
      break;
    case 'OtherWidget':
      widget = new OtherWidget(args[0]);
      break;
	case 'CatWidget':
      widget = new CatWidget(...args);
      break;
    default:
      throw new Error(`Unknown widget type: ${widgetType}`);
  }

  // Вставляем виджет в DOM
  const element = widget.render();
  element.setAttribute('draggable', 'true'); // делаем перетаскиваемым

  // Добавляем обработчики для drag-and-drop
  element.addEventListener('dragstart', (e) => {
    this._draggedWidget = element;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', ''); // для совместимости
    element.classList.add('dragging');
  });

  element.addEventListener('dragend', (e) => {
    element.classList.remove('dragging');
    this._draggedWidget = null;
  });

  this._widgets.push(widget);
  this._container.appendChild(element);
  return this._widgets.length - 1;
}

  /**
   * Удаляет виджет с панели
   * @param {number} widgetId - ID виджета
   */
  removeWidget(widgetId) {
    if (widgetId < 0 || widgetId >= this._widgets.length) {
      throw new Error(`Invalid widget ID: ${widgetId}`);
    }
    
    const widget = this._widgets[widgetId];
    
    // Вызываем метод destroy() виджета, если он существует
    if (widget.destroy && typeof widget.destroy === 'function') {
      widget.destroy();
    }
    
    // Удаляем виджет из DOM
    const widgetElement = widget.render();
    if (widgetElement && widgetElement.parentNode) {
      widgetElement.parentNode.removeChild(widgetElement);
    }
    
    // Удаляем виджет из массива
    this._widgets.splice(widgetId, 1);
  }

  /**
   * Возвращает список всех виджетов (копию массива)
   * @returns {Array} Массив виджетов
   */
  getWidgets() {
    return [...this._widgets];
  }
}
export default Dashboard;