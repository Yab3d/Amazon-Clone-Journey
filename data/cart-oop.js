  function Cart(localStoragekey){
    const cart = {

    cartItems:undefined,

  lodefromstorage(){
  this.cartItems = JSON.parse(localStorage.getItem(localStoragekey));
if (!this.cartItems) {
  this.cartItems = [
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
},

savetostorage() {
  localStorage.setItem(localStoragekey, JSON.stringify(this.cartItems));
}
,

 addtocart(productId) {
  let matchingitem;
  this.cartItems.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingitem = cartItem;
    }
  });

  if (matchingitem) {
    matchingitem.quantity += 1;
  } else {
    this.cartItems.push({
      productId: productId,
      quantity: 1,
      deliveryoptionId: "1",
    });
  }
  this.savetostorage();
},
 removefromcart(productId) {
  const newcart = [];
  this.cartItems.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newcart.push(cartItem);
    }
  });
  this.cartItems = newcart;
  this.savetostorage();
},

 updatedeliveryoption(productId, deliveryoptionId) {
  let matchingitem;

 this.cartItems.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingitem = cartItem;
    }
  });

  if (matchingitem) {
    matchingitem.deliveryoptionId = deliveryoptionId;
    this.savetostorage();
  } else {
    console.warn(`No cart item found for productId: ${productId}`);
  }
}

  };

return cart;


  }
  const cart = Cart('cart-oop');
  const bussinescart = Cart('cart-bussines');
  
  
  
 
cart.lodefromstorage();

  
  
 
bussinescart.lodefromstorage();
console.log(cart);
console.log(bussinescart);