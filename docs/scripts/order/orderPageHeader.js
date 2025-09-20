import { cart } from "../../data/cart.js";

export function loadOrderPageHeader(){
  let cartQuantity =0;
  
  cart.cartItems.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  const orderHeaderHTML = ` 
    <div class="ajmart-header-left-section">
      <a href="index.html" class="header-link">
        <img class="ajmart-logo"
          src="images/ajmart-logo-white.png">
        <img class="ajmart-mobile-logo"
          src="images/ajmart-mobile-logo-white.png">
      </a>
    </div>

    <div class="ajmart-header-middle-section">
      <input class="search-bar" type="text" placeholder="Search">

      <button class="search-button">
        <img class="search-icon" src="images/icons/search-icon.png">
      </button>
    </div>

    <div class="ajmart-header-right-section">
      <a class="orders-link header-link" href="orders.html">
        <span class="returns-text">Returns</span>
        <span class="orders-text">& Orders</span>
      </a>

      <a class="cart-link header-link" href="checkout.html">
        <img class="cart-icon" src="images/icons/cart-icon.png">
        <div class="cart-quantity">${cartQuantity}</div>
        <div class="cart-text">Cart</div>
      </a>
    </div>
  `;

  document.querySelector('.js-ajmart-header')
    .innerHTML = orderHeaderHTML;
}