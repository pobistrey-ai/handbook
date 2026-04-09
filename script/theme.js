const btn = document.getElementById("theme-btn");
const html = document.documentElement;

btn.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  // Если сейчас light -> ставим dark (или убираем атрибут, возвращая к дефолту)
  // Если сейчас нет атрибута (dark) -> ставим light
  if (current === "light") {
    html.removeAttribute("data-theme"); // Возврат к темной (дефолт)
  } else {
    html.setAttribute("data-theme", "light"); // Включение светлой
  }
});
