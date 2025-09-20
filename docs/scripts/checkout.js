import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart.js";

async function loadPage() {
  try{
    // Fetch products and cart in parallel
    await Promise.all([loadProductsFetch(), loadCartFetch()]);

    // Render UI
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
  } catch (error) {
    console.log('Unexpected error, Please try Again later!');
  }
}
loadPage();

/*
Promise.all([
    loadProductsFetch(),

    new Promise((resolve) => {
    loadCart(() => {
        resolve();
    });
   })

]).then(() => {
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
});
*/

/*
new Promise((resolve) => {
    loadProducts(() => {//this anonymous function is passed as callback to loadProducts(fun);
    resolve();
  });

}).then(() => {
   return new Promise((resolve) => {
    loadCart(() => {
        resolve();
    });
   });

}).then(() => {
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
})
*/

/*
loadProducts(() => {
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
});
*/
