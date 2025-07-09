import { cart } from "../../data/cart.js";
import { grtproduct } from "../../data/products.js";
import { getdelivery } from "../deliveryoptions.js";
import { formatcurrency } from "../utils/many.js";
import { addorder, orders } from "../../data/orders.js";

export function renderpaymetnfunction() {
  let productpricecents = 0;
  let shippingprice = 0;

  cart.forEach((cartItem) => {
    const product = grtproduct(cartItem.productId);
    productpricecents += product.priceCents * cartItem.quantity;

    const deliveryOption = getdelivery(cartItem.deliveryoptionId);
    shippingprice += deliveryOption.pricecents;
  });

  const totalbeforetax = productpricecents + shippingprice;
  const taxcents = totalbeforetax * 0.1;
  const totalcents = totalbeforetax + taxcents;

  const paymentsymmaryhtml = ` <div class="payment-summary-title">Order Summary</div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${formatcurrency(productpricecents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatcurrency(shippingprice)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatcurrency(totalbeforetax)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatcurrency(taxcents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatcurrency(totalcents)}</div>
          </div>

          <button class="place-order-button button-primary js-place-order">
            Place your order
          </button>`;
          document.querySelector(".js-payment-summary").innerHTML = paymentsymmaryhtml; 

          document.querySelector('.js-place-order').addEventListener('click',async()=>{

            try{
                  const response = await fetch('https://supersimplebackend.dev/orders',{
              method:'POST',
              headers:{
                'content-Type':'application/json'
              },
              body:JSON.stringify({
                cart:cart
              })

            })
            const order =await response.json();
            addorder(order);

            }
            catch(error){
             console.log('uexoted')
              
            }
            window.location.href = 'orders.html';
          });

}
 