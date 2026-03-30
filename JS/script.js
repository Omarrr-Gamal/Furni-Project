let products = document.querySelectorAll(".product");

products.forEach(function (product) {

    let plusBtn = product.querySelector(".plusBtn");
    let minusBtn = product.querySelector(".minusBtn");
    let quantityEl = product.querySelector(".product-quantity");
    let priceEl = product.querySelector(".price");
    let totalEl = product.querySelector(".total");
    let removeBtn = product.querySelector(".removeBtn");

    let quantity = 1;
    let price = Number(priceEl.textContent);

    function updateTotal() {
        totalEl.textContent = "$" + (price * quantity);;
        quantityEl.textContent = quantity;
    }

    updateTotal();
// to increase quantity
    plusBtn.addEventListener("click", function () {
        quantity++;
        updateTotal();
    });
// to decrease quantity
    minusBtn.addEventListener("click", function () {
        if (quantity > 1) {
            quantity--;
            updateTotal();
        }
    });
    // to remove product
    removeBtn.addEventListener("click", function () {
        product.remove();
    });

});