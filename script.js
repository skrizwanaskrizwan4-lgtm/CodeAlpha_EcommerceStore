
let count = 0;

const button = document.getElementById("addBtn");

button.addEventListener("click", function() {
    count++;

    document.getElementById("cart").innerText =
        "Cart Items: " + count;

    alert("Product Added Successfully!");
});





