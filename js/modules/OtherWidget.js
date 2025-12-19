import UIComponent from './UIComponent.js';

class OtherWidget extends UIComponent {
    constructor(config = {}) {
        super(config.title || 'Житель ACNH', `villager-${Date.now()}`);
        this._villagerData = null;
    }

    async _fetchVillager() {
        try {
            const url = 'https://raw.githubusercontent.com/alexislours/ACNHAPI/master/villagers.json';
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`);
            }
            
            const villagers = await response.json();
            
            // Преобразуем в массив (на случай если API вернет объект)
            const villagersArray = Array.isArray(villagers) ? villagers : Object.values(villagers);
            
            if (villagersArray.length === 0) throw new Error('Список жителей пуст');

            // Выбираем случайного жителя
            this._villagerData = villagersArray[Math.floor(Math.random() * villagersArray.length)];
            
            this.updateUI();
        } catch (e) {
            console.error('Ошибка загрузки данных ACNH:', e);
            if (this._element) {
                const content = this._element.querySelector('.acnh-content');
                if (content) content.innerHTML = '<p style="color:red">Ошибка загрузки данных</p>';
            }
        }
    }

    updateUI() {
        if (!this._element || !this._villagerData) return;
        const content = this._element.querySelector('.acnh-content');
        
        // Извлекаем имя и картинку (проверяем разные форматы API)
        const nameData = this._villagerData.name;
        const name = nameData['name-EUru'] || nameData['name-USen'] || 'Житель';
        const villagerId = this._villagerData['file-name'];
        const img = `https://raw.githubusercontent.com/alexislours/ACNHAPI/master/images/villagers/${villagerId}.png`;
		const phrase = this._villagerData['catch-translations']?.['catch-EUru'] || 
                   this._villagerData['catch-phrase'] || 
                   'Привет!';

        content.innerHTML = `
        <div style="text-align: center; padding: 10px;">
            <img src="${img}" alt="${name}" 
                 onerror="this.style.display='none';"
                 style="width: 256px; height: 256px; background: #fff; border-radius: 50%; object-fit: contain; border: 2px solid #f0e6d2;">
            <div style="margin-top: 5px; font-weight: bold; color: #4b3f33;">${name}</div>
            <div style="font-size: 0.85em; font-style: italic; color: #6d963c;">"${phrase}"</div>
        </div>
    `;
    }

    render() {
    this._element = document.createElement('div');
    this._element.className = 'widget acnh-widget';
    this._element.setAttribute('draggable', 'true');

    // 1. Сначала формируем HTML-структуру
    this._element.innerHTML = `
        <div class="widget-header">
            <span>Сегодня в гостях</span>
            <button class="remove-btn" title="Удалить виджет">&minus;</button>
        </div>
        <div class="acnh-content">Загрузка...</div>
    `;

    // 2. Делегирование событий: один слушатель на весь элемент виджета
    this._element.addEventListener('click', (e) => {
        // Проверяем, был ли клик по кнопке удаления или её дочерним элементам
        if (e.target.classList.contains('remove-btn')) {
            e.stopPropagation();
            this._element.remove();
        }
    });

    // 3. Запускаем загрузку данных
    if (!this._villagerData) {
        this._fetchVillager();
    }

    return this._element;
}
}

export default OtherWidget;