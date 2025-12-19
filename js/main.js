// Импорт классов
import UIComponent from './modules/UIComponent.js'; // Импортируем класс UIComponent
import ToDoWidget from './modules/ToDoWidget.js'; // Импортируем класс ToDoWidget
import QuoteWidget from './modules/QuoteWidget.js'; // Импортируем класс QuoteWidget
import WeatherWidget from './modules/WeatherWidget.js';
import OtherWidget from './modules/OtherWidget.js';
import CatWidget from './modules/CatWidget.js';
import Dashboard from './modules/Dashboard.js';

class WidgetForm {
    constructor(dashboard) {
        this.dashboard = dashboard;
        this.initElements();
        this.bindEvents();
    }

    initElements() {
        this.showFormBtn = document.getElementById('show-widget-form');
        this.widgetForm = document.querySelector('.widget-form');
        this.widgetTypeSelect = document.getElementById('widget-type');
        this.widgetOptions = document.getElementById('widget-options');
        this.addWidgetBtn = document.getElementById('add-widget');
        this.cancelBtn = document.getElementById('cancel-widget');
    }

    bindEvents() {
        this.showFormBtn.addEventListener('click', () => this.toggleForm());
        this.widgetTypeSelect.addEventListener('change', (e) => this.showWidgetOptions(e.target.value));
        this.addWidgetBtn.addEventListener('click', () => this.addWidget());
        this.cancelBtn.addEventListener('click', () => this.toggleForm());
    }

    toggleForm() {
        this.widgetForm.classList.toggle('hidden');
        if (!this.widgetForm.classList.contains('hidden')) {
            this.widgetTypeSelect.value = '';
            this.widgetOptions.innerHTML = '';
            this.widgetOptions.classList.add('hidden');
        }
    }

    showWidgetOptions(widgetType) {
        this.widgetOptions.innerHTML = '';
        this.widgetOptions.classList.add('hidden');

        if (!widgetType) return;

        let optionsHTML = '';
        
        switch(widgetType) {
            case 'todo':
                optionsHTML = `
                    <label for="todo-title">Название списка</label>
                    <input type="text" id="todo-title" placeholder="Мои задачи">
                `;
                break;
            case 'quote':
                break;
			case 'weather':
                optionsHTML = `
                    <label for="weather-city">Город</label>
                    <input type="text" id="weather-city" placeholder="Например: Москва">
                `;
                break;
			case 'other':
                optionsHTML = `<p>Рядом побудет случайный житель Animal Crossing</p>`;
                break;
			case 'cat':
                optionsHTML = `<p>Появится милое фото котика</p>`;
                break;
        }

        this.widgetOptions.innerHTML = optionsHTML;
        this.widgetOptions.classList.remove('hidden');
    }

    addWidget() {
        const widgetType = this.widgetTypeSelect.value;
        
        if (!widgetType) {
            alert('Пожалуйста, выберите тип виджета');
            return;
        }

        let widgetConfig = {};
        
        switch(widgetType) {
            case 'todo':
                widgetConfig.title = document.getElementById('todo-title')?.value || 'Мои задачи';
                this.dashboard.addWidget('ToDoWidget', widgetConfig);
                break;
            case 'quote':
                widgetConfig.author = document.getElementById('quote-author')?.value || '';
                this.dashboard.addWidget('QuoteWidget', widgetConfig);
                break;
            case 'weather':
                widgetConfig.city = document.getElementById('weather-city')?.value || 'Москва';
                this.dashboard.addWidget('WeatherWidget', widgetConfig);
                break;
			case 'other':
                this.dashboard.addWidget('OtherWidget', { title: 'Сосед' });
                break;
			case 'cat':
                this.dashboard.addWidget('CatWidget', { title: 'Милота' });
                break;
        }

        this.toggleForm();
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new Dashboard(document.getElementById('dashboard'));
    new WidgetForm(dashboard);
});