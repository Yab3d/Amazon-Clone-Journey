import { cart, addtocart } from "../../data/cart.js";
import { products,loadproducts } from "../../data/products.js";
import { formatcurrency } from "./many.js";

loadproducts(renderproductgrid);



function renderproductgrid()

{
let productsHTML = "";
products.forEach((product) => {
  productsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img
          class="product-image"
          src="${product.image}"
        />
      </div> 

      <div class="product-name limit-text-to-2-lines">
       ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars" src="${product.getstarsurl()}" />
        <div class="product-rating-count link-primary">${
          product.rating.count
        }</div>
      </div>

      <div class="product-price">${product.getprice()
      }</div>

      <div class="product-quantity-container">
        <select>
          <option selected value="1">
            1
          </option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      ${product.extrainfohtml()}

      <div class="product-spacer"></div>

      <div class="added-to-cart">
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button class="add-to-cart-button button-primary js-addtocart" data-product-id = "${
        product.id
      }">Add to Cart</button>
    </div>
  `;
});

document.querySelector(".js-grid").innerHTML = productsHTML;

function updatecartqunatity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
}
document.querySelectorAll(".js-addtocart").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    addtocart(productId);
    updatecartqunatity();
  });
});}
