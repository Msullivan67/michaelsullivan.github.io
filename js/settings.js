const buttons = document.querySelectorAll(".cursor-controls button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const cursorImage = btn.dataset.cursor;

    // Apply cursor
    document.body.style.cursor = cursorImage === "auto"
      ? "auto"
      : `url('${cursorImage}') 24 24, auto`;

    // Save selection
    localStorage.setItem("selectedCursor", cursorImage);

    // Visual highlight
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const savedCursor = localStorage.getItem("selectedCursor");

  if (savedCursor) {
    document.body.style.cursor = savedCursor === "auto"
      ? "auto"
      : `url('${savedCursor}') 24 24, auto`;
  }
});
