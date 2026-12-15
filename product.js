let price = document.getElementById("price");
let amount = document.getElementById("amount");

price.addEventListener("input", function() {
    amount.innerHTML = Number(price.value).toLocaleString("en-IN");
});