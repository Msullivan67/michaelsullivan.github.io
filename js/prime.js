document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("mouseover", () => (link.style.color = "#4da8da"));
    link.addEventListener("mouseout", () => (link.style.color = ""));
  });

  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach(card => {
    const radio = card.querySelector(".select-item");
    card.addEventListener("click", e => {
      if (e.target.tagName === "INPUT") return;
      radio.checked = !radio.checked;
      card.classList.toggle("selected", radio.checked);
    });
  });
  
});
