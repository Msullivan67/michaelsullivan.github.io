document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("mouseover", () => (link.style.color = "#4da8da"));
    link.addEventListener("mouseout", () => (link.style.color = ""));
  });

  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach(card => {
    const checkbox = card.querySelector(".select-item");
    card.addEventListener("click", e => {
      if (e.target.tagName === "INPUT") return;
      checkbox.checked = !checkbox.checked;
      card.classList.toggle("selected", checkbox.checked);
    });
  });

  if (document.getElementById("checkout-btn")) setupStorePage();
  if (document.querySelector("aside")) setupPaymentPage();
});

function setupStorePage() {
  const checkoutBtn = document.getElementById("checkout-btn");
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener("click", () => {
    const selectedItems = [];
    const itemPrices = [];
    const itemImages = [];
    let totalPrice = 0;

    document.querySelectorAll(".product-card").forEach(card => {
      const checkbox = card.querySelector(".select-item");
      if (checkbox.checked) {
        const itemName = card.querySelector(".item").textContent.trim();
        const itemPrice = card.querySelector(".price").textContent.trim();
        const itemImage = card.querySelector(".product").getAttribute("src");

        selectedItems.push(itemName);
        itemPrices.push(itemPrice);
        itemImages.push(itemImage);
        totalPrice += parseFloat(itemPrice.replace(/[^0-9.]/g, ""));
      }
    });

    localStorage.setItem("selectedItems", JSON.stringify(selectedItems));
    localStorage.setItem("itemPrices", JSON.stringify(itemPrices));
    localStorage.setItem("itemImages", JSON.stringify(itemImages));
    localStorage.setItem("totalPrice", totalPrice.toFixed(2));

    window.location.href = "payment.html";
  });
}

function setupPaymentPage() {
  const aside = document.querySelector("aside");
  if (!aside) return;

  const items = JSON.parse(localStorage.getItem("selectedItems")) || [];
  const prices = JSON.parse(localStorage.getItem("itemPrices")) || [];
  const images = JSON.parse(localStorage.getItem("itemImages")) || [];
  const subtotal = parseFloat(localStorage.getItem("totalPrice")) || 0;

  const taxRate = 999999.99;
  const taxAmount = subtotal * taxRate;
  const grandTotal = subtotal + taxAmount;

  const receiptDiv = document.createElement("div");
  const title = document.createElement("h2");
  title.textContent = "Your Selected Items:";
  receiptDiv.appendChild(title);

  if (items.length > 0) {
    const ol = document.createElement("ol");
    for (let i = 0; i < items.length; i++) {
      const li = document.createElement("li");
      li.classList.add("receipt-item");

      const info = document.createElement("span");
      info.textContent = `${items[i]} — ${prices[i]}`;

      const img = document.createElement("img");
      img.src = images[i];
      img.alt = items[i];
      img.style.width = "80px";
      img.style.height = "80px";
      img.style.objectFit = "cover";
      img.style.borderRadius = "8px";
      img.style.marginLeft = "20px";

      li.appendChild(info);
      li.appendChild(img);
      ol.appendChild(li);
    }

    receiptDiv.appendChild(ol);

    const summary = document.createElement("div");
    summary.innerHTML = `
      <p>Subtotal: $${subtotal.toFixed(2)}</p>
      <p>Shipping Fee: $${taxAmount.toFixed(2)}</p>
      <p><strong>Total: $${grandTotal.toFixed(2)}</strong></p>
    `;
    receiptDiv.appendChild(summary);
  } else {
    const msg = document.createElement("p");
    msg.textContent = "No items selected.";
    receiptDiv.appendChild(msg);
  }

  aside.appendChild(receiptDiv);
}

