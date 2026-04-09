document.addEventListener("DOMContentLoaded", () => {
  const widget = document.getElementById("hslWidget");
  if (!widget) return;

  const box = widget.querySelector("#hslBox");
  const inputs = widget.querySelectorAll('input[type="range"]');

  // Функция обновления
  const update = () => {
    let h, s, l;

    // Собираем значения из инпутов по data-type
    inputs.forEach((input) => {
      const type = input.dataset.type;
      const val = input.value;

      // Обновляем цифру рядом с ползунком
      const display = widget.querySelector(`.val-display[data-val="${type}"]`);
      if (display) display.textContent = val;

      // Сохраняем переменные
      if (type === "h") h = val;
      if (type === "s") s = val;
      if (type === "l") l = val;
    });

    // Применяем к квадрату
    box.style.setProperty("--h", h);
    box.style.setProperty("--s", `${s}%`);
    box.style.setProperty("--l", `${l}%`);

    // Обновляем код внизу
    document.getElementById("out-h").textContent = h;
    document.getElementById("out-s").textContent = s;
    document.getElementById("out-l").textContent = l;

    // Меняем цвет текста для контраста
    // Если светлота > 60%, текст черный, иначе белый
    const isLight = l > 60;
    box.style.color = isLight ? "#000" : "#fff";
    box.style.textShadow = isLight ? "none" : "0 1px 2px rgba(0,0,0,0.5)";
  };

  // Вешаем слушатель на каждый ползунок
  inputs.forEach((input) => {
    input.addEventListener("input", update);
  });
});
