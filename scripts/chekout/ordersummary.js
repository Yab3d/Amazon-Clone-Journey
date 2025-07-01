import { cart, removefromcart, updatedeliveryoption } from "../../data/cart.js";
import { products, grtproduct } from "../../data/products.js";
import { formatcurrency } from "../utils/many.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryoptions, getdelivery } from "../deliveryoptions.js";
import { renderpaymetnfunction } from "./paymentsummary.js";
export function renderordersummer() {
  let cartsummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingproduct = grtproduct(productId);

    const deliveryoptionId = cartItem.deliveryoptionId;
    const deliveryoption = getdelivery(deliveryoptionId);

    // Fallback if no delivery option found
    if (!deliveryoption) {
      // Use a default delivery option (e.g., the first one)
      deliveryoption = deliveryoptions[0];
    }

    const today = dayjs();
    const deliverydate = today.add(deliveryoption.deliverydays, "days");
    const datestring = deliverydate.format("dddd, MMMM D");
    cartsummaryHTML += ` <div class="cart-item-container
    js-cart-item-container js-cart-item-container-${
      matchingproduct.id
    }">
            <div class="delivery-date js-delivery-option">Delivery date:${datestring}</div>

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
                <div class="product-quantity js-product-quantity-${matchingproduct.id}"> 
                  <span> Quantity: <span class="quantity-label">${
                    cartItem.quantity
                  }</span> </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingproduct.id}" data-product-id="${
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
      <div class="delivery-option js-delivery-option"
        data-product-id="${matchingproduct.id}"
        data-delivery-option-id="${deliveryoption.id}">
        <input
          type="radio"
          class="delivery-option-input"
          name="delivery-option-${matchingproduct.id}"
          value="${deliveryoption.id}"
          ${ischecked ? "checked" : ""}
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
      renderpaymetnfunction();
    });
  });
  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const productId = element.dataset.productId;
      const deliveryoptionId = element.dataset.deliveryOptionId;
      updatedeliveryoption(productId, deliveryoptionId);
      renderordersummer();
      renderpaymetnfunction();
    });
  });
}

