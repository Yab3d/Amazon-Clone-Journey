export let cart;
lodefromstorage();
export function lodefromstorage(){

  cart = JSON.parse(localStorage.getItem("cart"));
if (!cart) {
  cart = [
    ({
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
      deliveryoptionId: "1",
    },
    {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1,
      deliveryoptionId: "2",
    }),
  ];
}
}

function savetostorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
export function addtocart(productId) {
  let matchingitem;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingitem = cartItem;
    }
  });

  if (matchingitem) {
    matchingitem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryoptionId: "1",
    });
  }
  savetostorage();
}

export function removefromcart(productId) {
  const newcart = [];
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newcart.push(cartItem);
    }
  });
  cart = newcart;
  savetostorage();
}
export function updatedeliveryoption(productId, deliveryoptionId) {
  let matchingitem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingitem = cartItem;
    }
  });

  if (matchingitem) {
    matchingitem.deliveryoptionId = deliveryoptionId;
    savetostorage();
  } else {
    console.warn(`No cart item found for productId: ${productId}`);
  }
}


export function loadcart(fun){
 const xhr= new XMLHttpRequest();
 xhr.addEventListener('load',()=>{
console.log(xhr.response);

console.log('load products');
fun();
 });
 xhr.open('GET','https://supersimplebackend.dev/cart');
 xhr.send();
}
