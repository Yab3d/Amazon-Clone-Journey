import { renderordersummer } from "../../scripts/chekout/ordersummary.js";
import { lodefromstorage, cart } from "../../data/cart.js";
import { loadproducts,loadprouctfetch } from "../../data/products.js";

describe('test suite: renderordersummary', () => {
  const productid1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productid2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";
   beforeAll((done)=>{
    loadprouctfetch().then(()=>{
      done();
    }); (()=>{
      done();
    });
   })
  beforeEach(() => {
    // ✅ Fix: Insert expected DOM before rendering
    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    // ✅ Set spies
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId: productid1,
          quantity: 2,
          deliveryoptionId: "1",
        },
        {
          productId: productid2,
          quantity: 1,
          deliveryoptionId: "2",
        }
      ]);
    });

    lodefromstorage();
    renderordersummer();
  });

  it('displays the cart', () => {
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    expect(document.querySelector(`.js-product-quantity-${productid1}`).innerText).toContain('Quantity: 2');
    expect(document.querySelector(`.js-product-quantity-${productid2}`).innerText).toContain('Quantity: 1');

    document.querySelector('.js-test-container').innerHTML = ''; // optional cleanup
  });

  it('removes a product', () => {
    // ✅ Simulate clicking the delete button
    document.querySelector(`.js-delete-link-${productid1}`).click();

    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect(document.querySelector(`.js-cart-item-container-${productid1}`)).toEqual(null);
    expect(document.querySelector(`.js-cart-item-container-${productid2}`)).not.toEqual(null);

    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productid2);

    document.querySelector('.js-test-container').innerHTML = '';
  });
});
