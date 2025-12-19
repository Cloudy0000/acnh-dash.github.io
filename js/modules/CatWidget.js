import UIComponent from './UIComponent.js';

class CatWidget extends UIComponent {
    constructor(config = {}) {
        super(config.title || 'Милый котик', `cat-${Date.now()}`);
        // Сразу формируем рабочую ссылку
        this._imgUrl = `https://cataas.com/cat?t=${Date.now()}?width=361&height=300`;
    }

    _fetchCat() {
        // Просто обновляем метку времени, чтобы картинка была новой
        this._imgUrl = `https://cataas.com/cat?t=${Date.now()}?width=361&height=300`;
        this.updateUI();
    }

    updateUI() {
        if (!this._element) return;
        const content = this._element.querySelector('.cat-content');
        if (!content) return;

        content.innerHTML = `
            <div class="cat-card">
                <img src="${this._imgUrl}" alt="Котик" class="cat-img" 
                     style="width:100%; height:300px; object-fit:cover; border-radius:8px; display:block; background:#f0f0f0;"
                     onload="this.style.opacity='1'"
                     style="opacity:0; transition: opacity 0.3s;">
                <button class="new-cat-btn">Другой котик</button>
            </div>
        `;
        // Индивидуальный addEventListener удален, так как заменен делегированием в render()
    }

    render() {
        this._element = document.createElement('div');
        this._element.className = 'widget cat-widget';
        this._element.setAttribute('draggable', 'true');

        this._element.innerHTML = `
            <div class="widget-header">
                <span>${this.title}</span>
                <button class="remove-btn" title="Удалить">&minus;</button>
            </div>
            <div class="cat-content"></div>
        `;

        // Делегирование событий: один слушатель на весь виджет
        this._element.addEventListener('click', (e) => {
            // Обработка кнопки удаления виджета
            if (e.target.classList.contains('remove-btn')) {
                e.stopPropagation();
                this._element.remove();
                return;
            }

            // Обработка кнопки "Другой котик"
            if (e.target.classList.contains('new-cat-btn')) {
                const content = this._element.querySelector('.cat-content');
                if (content) content.innerHTML = '<div class="weather-loading">Ищем котика...</div>';
                this._fetchCat();
            }
        });

        this.updateUI();
        return this._element;
    }
}

export default CatWidget;