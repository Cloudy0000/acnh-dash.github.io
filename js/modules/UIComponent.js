// Базовый класс для UI-компонентов
class UIComponent {
  /**
   * Конструктор базового класса UIComponent.
   * @param {string} title - Заголовок компонента.
   * @param {string} id - Уникальный идентификатор компонента.
   */
  constructor(title, id) {
    this._title = title; // Приватное свойство для хранения заголовка
    this._id = id; // Приватное свойство для хранения идентификатора
    this._element = null; // Приватное свойство для хранения DOM-элемента
  }

  /**
   * Геттер для получения заголовка компонента.
   * @returns {string} Заголовок компонента.
   */
  get title() {
    return this._title;
  }

  /**
   * Геттер для получения идентификатора компонента.
   * @returns {string} Идентификатор компонента.
   */
  get id() {
    return this._id;
  }

  /**
   * Метод render() создает и возвращает базовый DOM-элемент.
   * @returns {HTMLElement} DOM-элемент компонента.
   */
  render() {
    this._element = document.createElement('div'); // Создаем пустой div
    this._element.id = this._id; // Устанавливаем идентификатор
    this._element.textContent = this._title; // Устанавливаем заголовок
    return this._element;
  }

  /**
   * Метод destroy() удаляет компонент из DOM и очищает ресурсы.
   */
  destroy() {
    if (this._element && this._element.parentNode) {
      this._element.parentNode.removeChild(this._element); // Удаляем элемент из DOM
    }
    this._element = null; // Очищаем ссылку на элемент
  }
}

// Экспорт класса для использования в других модулях
export default UIComponent;