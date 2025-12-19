document.addEventListener('DOMContentLoaded', function() {
  // Показываем прелоадер сразу
  const preloader = document.querySelector('.preloader');
  
  // Имитация загрузки (в реальном проекте замените на window.onload)
  setTimeout(function() {
    preloader.style.opacity = '0';
    setTimeout(function() {
      preloader.style.display = 'none';
    }, 500); // Совпадает с временем transition
  }, 2000); // Время показа прелоадера (2 секунды)
});