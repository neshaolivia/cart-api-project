async function getCarts() {
  const container = document.getElementById("cartContainer");
  container.innerHTML = "Loading...";

  try {
    const response = await fetch("https://dummyjson.com/carts");
    const data = await response.json();

    displayCarts(data.carts);
  } catch (error) {
    container.innerHTML = "Error fetching data!";
    console.error(error);
  }
}

function displayCarts(carts) {
  const container = document.getElementById("cartContainer");
  container.innerHTML = "";

  carts.forEach(cart => {
    let productsHTML = "";

    cart.products.forEach(product => {
      productsHTML += `
        <div class="product">
          <strong>${product.title}</strong><br>
          Price: $${product.price} | Qty: ${product.quantity}
        </div>
      `;
    });

    const cartHTML = `
      <div class="cart">
        <h3>Cart ID: ${cart.id}</h3>
        <p>User ID: ${cart.userId}</p>
        <p>Total: $${cart.total}</p>
        <p>Total Products: ${cart.totalProducts}</p>
        <p>Total Quantity: ${cart.totalQuantity}</p>
        <h4>Products:</h4>
        ${productsHTML}
      </div>
    `;

    container.innerHTML += cartHTML;
  });
}