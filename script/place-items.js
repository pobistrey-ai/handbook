const demo = document.querySelector(".card__demo--place-items");
const button = document.getElementById("place-toggle-grid");

// 2. Массив значений
const values = ["stretch", "center", "start", "end"];

// 3. Счётчик (начинаем с 0 = stretch)
let currentIndex = 0;

// 4. Обработчик клика
button.addEventListener("click", () => {
  console.log("!!! КЛИК СРАБОТАЛ !!!");
  // Увеличиваем счётчик
  currentIndex++;

  // Если больше 3 → сбрасываем в 0
  if (currentIndex > 3) {
    currentIndex = 0;
  }

  // Берём текущее значение
  const currentValue = values[currentIndex];

  // Удаляем все place-* классы
  demo.classList.remove(
    "card__demo--place-stretch",
    "card__demo--place-center",
    "card__demo--place-start",
    "card__demo--place-end",
  );

  // Добавляем новый класс
  demo.classList.add(`card__demo--place-${currentValue}`);

  // Меняем текст кнопки
  button.textContent = `place-items: ${currentValue}`;
});

// ===== JUSTIFY-CONTENT: ИНТЕРАКТИВНОЕ ДЕМО =====

// 1. Находим элементы
const justifyWrapper = document.querySelector(".justify-content-wrapper");
const justifyButton = document.getElementById("place-toggle-grid-jc");

// Проверка на случай, если элементы не найдены
if (!justifyWrapper || !justifyButton) {
  console.error("❌ Не найдены .justify-content-wrapper или #place-toggle-grid-jc");
} else {
  console.log("✅ Justify-content демо инициализировано");
}

// 2. Массив значений (7 штук)
const justifyValues = ["start", "center", "end", "stretch", "space-between", "space-around", "space-evenly"];

// 3. Счётчик (начинаем с 0 = start)
let justifyIndex = 0;

// 4. Функция обновления классов
function updateJustifyClasses(newValue) {
  // Удаляем ВСЕ возможные модификаторы
  justifyValues.forEach((value) => {
    justifyWrapper.classList.remove(`justify-content-wrapper--justify-${value}`);
  });

  // Добавляем новый модификатор
  justifyWrapper.classList.add(`justify-content-wrapper--justify-${newValue}`);
}

// 5. Обработчик клика
justifyButton.addEventListener("click", () => {
  console.log("!!! JUSTIFY-CONTENT КЛИК !!!");

  // Увеличиваем счётчик
  justifyIndex++;

  // Если больше 6 → сбрасываем в 0 (индексы 0-6)
  if (justifyIndex > 6) {
    justifyIndex = 0;
  }

  // Берём текущее значение
  const currentValue = justifyValues[justifyIndex];

  // Обновляем классы
  updateJustifyClasses(currentValue);

  // Меняем текст кнопки
  justifyButton.textContent = `justify-content: ${currentValue}`;

  // Лог для отладки
  console.log(`→ justify-content: ${currentValue}`);
});

// 6. Инициализация при загрузке (чтобы класс точно был применён)
document.addEventListener("DOMContentLoaded", () => {
  const initialValue = justifyValues[justifyIndex];
  updateJustifyClasses(initialValue);
  justifyButton.textContent = `justify-content: ${initialValue}`;
  console.log(`🎯 Начальное состояние: ${initialValue}`);
});
