let cart = 0;

function drawProducts() {
  const company = document.getElementById("companyFilter").value;
  const maxPrice = document.getElementById("priceFilter").value;
  document.getElementById("priceText").textContent = maxPrice;

  fetch(`api.php?action=products`)
    .then(res => res.json())
    .then(products => {
      const filtered = products.filter(p => {
        return (company === "all" || p.company === company) && parseFloat(p.price) <= maxPrice;
      });

      document.getElementById("showCount").textContent = filtered.length + " shoes";
      const productList = document.getElementById("productList");
      productList.innerHTML = "";

      filtered.forEach((p, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <div class="card-img">
            <img src="${p.image_url}" alt="${p.name}" onerror="this.src='https://placehold.co/300x200?text=No+Image'">
          </div>
          <div class="card-body">
            <h3>${p.name}</h3>
            <div class="company">${p.company}</div>
            <div class="price-line">price: $${p.price}</div>
            <select id="size-${index}">
              ${p.sizes ? p.sizes.map(s => `<option value="${s}">${s}</option>`).join("") : '<option>N/A</option>'}
            </select>
            <button class="buy-btn" data-index="${index}">Buy</button>
          </div>
        `;
        productList.appendChild(card);
      });

      document.querySelectorAll(".buy-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const index = Number(btn.dataset.index);
          const size = document.getElementById(`size-${index}`).value;
          const item = filtered[index];
          
          cart++;
          document.getElementById("cartCount").textContent = cart;
          alert(`Added to Cart!\nItem: ${item.name}\nSize: ${size}\nPrice: $${item.price}`);
        });
      });
    })
    .catch(err => console.error("Error loading products:", err));
}

drawProducts();

document.getElementById("companyFilter").addEventListener("change", drawProducts);
document.getElementById("priceFilter").addEventListener("input", drawProducts);