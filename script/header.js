// === МОДАЛКА: ОТКРЫТЬ/ЗАКРЫТЬ ===

// 1. Находим элементы модалки
const menuBtn = document.querySelector(".site-header__menu-btn");
const modalWrapper = document.querySelector(".site-menu-modal__wrapper");
const modalClose = document.querySelector(".site-menu-modal__close");

// 2. Функция: открыть модалку
const openModal = () => {
  modalWrapper?.classList.add("is-open");
  document.body.classList.add("modal-open"); // Флаг для CSS (скрыть хедерные кнопки)
  document.body.style.overflow = "hidden";
};

// 3. Функция: закрыть модалку
const closeModal = () => {
  modalWrapper?.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  document.body.style.overflow = "";
};

// 4. Вешаем события на кнопки модалки
menuBtn?.addEventListener("click", openModal);
modalClose?.addEventListener("click", closeModal);

// 5. Закрыть, если кликнули по фону
modalWrapper?.addEventListener("click", (e) => {
  if (e.target === modalWrapper) {
    closeModal();
  }
});

// 6. Закрыть по нажатию Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalWrapper?.classList.contains("is-open")) {
    closeModal();
  }
});

// === ПЕРЕКЛЮЧЕНИЕ ТЕМЫ ===

// ← ИЗМЕНЕНИЕ: ищем по классу .theme-btn (работает для всех кнопок темы)
const themeBtns = document.querySelectorAll(".theme-btn");
const html = document.documentElement;

// 1. Функция: применить тему
const applyTheme = (theme) => {
  if (theme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
};

// 2. Функция: переключить тему
const toggleTheme = () => {
  const current = localStorage.getItem("theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
};

// 3. При загрузке: применить сохранённую тему или системную
const initTheme = () => {
  const saved = localStorage.getItem("theme");

  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
};

// 4. Вешаем обработчики на ВСЕ кнопки с классом .theme-btn
themeBtns.forEach((btn) => {
  btn?.addEventListener("click", toggleTheme);
});

// 5. Инициализация при загрузке
initTheme();

// 6. Слушать изменение системной темы (если пользователь не выбрал сам)
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    applyTheme(e.matches ? "dark" : "light");
  }
});
