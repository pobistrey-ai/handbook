/* === INTERACTIVE DEMO: display: none === */
const toggleBtn = document.getElementById("toggle-display-none");
const targetElement = document.querySelector(".card__demo-item--target");

if (toggleBtn && targetElement) {
  toggleBtn.addEventListener("click", () => {
    // Переключаем класс
    targetElement.classList.toggle("is-hidden");

    // Меняем текст кнопки
    if (targetElement.classList.contains("is-hidden")) {
      toggleBtn.textContent = "display:none";
    } else {
      toggleBtn.textContent = "display:block";
    }
  });
}
