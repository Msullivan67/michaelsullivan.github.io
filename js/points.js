(function () {
  const KEY = "clicks_ls";
  const BUY_KEY = "purchased_items";

  function getClicks() {
    return parseInt(localStorage.getItem(KEY), 10) || 0;
  }

  function setClicks(n) {
    const v = Math.max(0, Math.floor(n) || 0);
    localStorage.setItem(KEY, v);
    updateUI();
  }

  function addClick() {
    setClicks(getClicks() + 1);
  }

  function getPurchased() {
    return JSON.parse(localStorage.getItem(BUY_KEY) || "[]");
  }

  function savePurchased(arr) {
    localStorage.setItem(BUY_KEY, JSON.stringify(arr));
    updateUI();
  }

 function updateUI() {
  const counter = document.getElementById("click-count");
  counter.textContent = getClicks();

  const purchased = getPurchased();

  document.querySelectorAll("[data-cost][data-id]").forEach(btn => {
    const cost = parseInt(btn.getAttribute("data-cost"), 10);
    const id = btn.getAttribute("data-id");

    const baseText = btn.getAttribute("data-name") || btn.textContent.split(" ✅")[0];
    btn.textContent = baseText;

    if (purchased.includes(id)) {
      btn.disabled = false;
      btn.textContent = baseText + " ✅ Owned"; 
    } else {
      btn.disabled = getClicks() < cost;
    }
  });
}

  document.addEventListener("click", e => {
    const btn = e.target;

    if (btn.matches("[data-cost][data-id]")) {
      const purchased = getPurchased();
      const id = btn.getAttribute("data-id");
      const cost = parseInt(btn.getAttribute("data-cost"), 10);

      if (!purchased.includes(id)) {
        if (getClicks() >= cost) {
          setClicks(getClicks() - cost);
          purchased.push(id);
          savePurchased(purchased);
          alert("Purchased!");
        } else {
          alert("Not enough clicks!");
        }
      } else {
        alert("Equipped!");
      }

      return; 
    }


    addClick();
  });


  document.addEventListener("DOMContentLoaded", updateUI);
})();