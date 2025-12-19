import UIComponent from './UIComponent.js';

class WeatherWidget extends UIComponent {
    /**
     * @param {Object} config - Объект с параметрами { title, city }
     */
    constructor(config = {}) {
        super(config.title || 'Погода', `weather-${Date.now()}`);
        this._city = config.city || 'Москва';
        this._temp = '--';
        this._description = 'Загрузка...';
    }

    /**
     * Метод для получения данных из бесплатного API (Open-Meteo)
     * Не требует ключа API, что удобно для учебного проекта.
     */
    async _fetchWeather() {
    try {
        // 1. Получение координат города
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(this._city)}&count=1&language=ru&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            this._description = 'Город не найден';
            this.updateUI();
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];
        this._city = name; // уточняем название

        // 2. Получение данных погоды
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherData = await weatherRes.json();

        this._temp = Math.round(weatherData.current_weather.temperature);
        this._description = this._getWeatherDesc(weatherData.current_weather.weathercode);
        this.updateUI();
    } catch (error) {
        console.error('Ошибка загрузки погоды:', error);
        this._description = 'Ошибка сети';
        this.updateUI();
    }
}

    // Простая интерпретация кодов погоды WMO
    _getWeatherDesc(code) {
        const codes = {
            0: 'Ясно',
            1: 'Преимущественно ясно', 2: 'Переменная облачность', 3: 'Пасмурно',
            45: 'Туман', 48: 'Иней',
            51: 'Морось', 61: 'Дождь', 71: 'Снег',
            80: 'Ливень', 95: 'Гроза'
        };
        return codes[code] || 'Странная погода';
    }

    /**
     * Обновляет содержимое уже отрисованного элемента
     */
    updateUI() {
        if (!this._element) return;
        const content = this._element.querySelector('.weather-content');
        if (content) {
            content.innerHTML = `
                <div class="weather-temp">${this._temp}°C</div>
                <div class="weather-city">${this._city}</div>
                <div class="weather-desc">${this._description}</div>
            `;
        }
    }

    render() {
        // Создаем контейнер через базовый класс
        this._element = document.createElement('div');
        this._element.id = this.id;
        this._element.className = 'widget weather-widget';
        this._element.setAttribute('draggable', 'true');
        this._element.innerHTML = `
        <div class="widget-header">
            <span>${this.title}</span>
            <button class="remove-btn" title="Удалить виджет">−</button>
        </div>
        <div class="weather-content">
            <div class="weather-loading">Загрузка данных...</div>
        </div>
    `;

    // Делегирование событий: один слушатель на весь элемент виджета
    this._element.addEventListener('click', (e) => {
        // Проверяем, был ли клик по кнопке удаления (classList.contains предпочтительнее в 2025)
        if (e.target.classList.contains('remove-btn')) {
            e.stopPropagation();
            this._element.remove(); 
        }
    });

    // Запускаем загрузку данных
    this._fetchWeather();

    return this._element;
    }
}

export default WeatherWidget;