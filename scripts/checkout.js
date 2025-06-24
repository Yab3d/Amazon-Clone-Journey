import { cart, removefromcart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatcurrency } from "./utils/many.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryoptions } from "./deliveryoptions.js";
let cartsummaryHTML = "";

cart.forEach((cartItem) => {
  const productId = cartItem.productId;

  let matchingproduct;
  products.forEach((product) => {
    if (product.id === productId) {
      matchingproduct = product;
    }
  });
  const deliveryoptionId = cartItem.deliveryoptionId;
  let deliveryoption;
  deliveryoptions.forEach((option) => {
    if (option.id === deliveryoptionId) {
      deliveryoption = option;
    }
  });
  const today = dayjs();
  const deliverydate = today.add(deliveryoption.deliverydays, "days");
  const datestring = deliverydate.format("dddd, MMMM D");
  cartsummaryHTML += ` <div class="cart-item-container js-cart-item-container-${
    matchingproduct.id
  }">
            <div class="delivery-date">Delivery date:${datestring}</div>

            <div class="cart-item-details-grid">
              <img
                class="product-image"
                src="${matchingproduct.image}"
              />

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingproduct.name}
                </div>
                <div class="product-price">$${formatcurrency(
                  matchingproduct.priceCents
                )}</div>
                <div class="product-quantity"> 
                  <span> Quantity: <span class="quantity-label">${
                    cartItem.quantity
                  }</span> </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${
                    matchingproduct.id
                  }">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
           ${deliveryoptionsHTML(matchingproduct, cartItem)}
                
              </div>
            </div>
          </div>`;
});
function deliveryoptionsHTML(matchingproduct, cartItem) {
  let html = "";
  deliveryoptions.forEach((deliveryoption) => {
    const today = dayjs();
    const deliverydate = today.add(deliveryoption.deliverydays, "days");
    const datestring = deliverydate.format("dddd, MMMM D");
    const pricestring =
      deliveryoption.pricecents === 0
        ? "free"
        : `$${formatcurrency(deliveryoption.pricecents)} - `;
    const ischecked = deliveryoption.id === cartItem.deliveryoptionId;

    html += `
      <div class="delivery-option">
        <input
          type="radio" ${ischecked ? "checked" : ""}
          class="delivery-option-input"
          name="delivery-option-${matchingproduct.id}"
        />
        <div>
          <div class="delivery-option-date">${datestring}</div>
          <div class="delivery-option-price">${pricestring}</div>
        </div>
      </div>`;
  });
  return html;
}

document.querySelector(".js-order-summary").innerHTML = cartsummaryHTML;
document.querySelectorAll(".js-delete-link").forEach((link) => {
  link.addEventListener("click", () => {
    const productId = link.dataset.productId;
    removefromcart(productId);
    const container = document.querySelector(
      `.js-cart-item-container-${productId}`
    );
    console.log(container);
    container.remove();
  });
});
