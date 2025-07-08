import { renderordersummer } from "./chekout/ordersummary.js";
import { renderpaymetnfunction } from "./chekout/paymentsummary.js";
import { loadproducts } from "../data/products.js";
import { loadcart } from "../data/cart.js";
//'import '../data/cart-class.js';
//import '../data/bakend-practice.js'


Promise.all([
    new Promise((resolve)=>{
   loadproducts(()=>{
    resolve('value 1'); 
   });
    
}),
new Promise((resolve)=>{
             loadcart(()=>{
                resolve();
             }); // ✅ spelling fixed
    })



]).then(()=>{
    renderordersummer();
    renderpaymetnfunction(); // ✅ spelling fix

});
/*
new Promise((resolve)=>{
   loadproducts(()=>{
    resolve('value 1'); 
   });
    
}).then((value)=>{

    console.log(value);
     return new Promise((resolve)=>{
             loadcart(()=>{
                resolve();
             }); // ✅ spelling fixed
    });

}).then(()=>{
      renderordersummer();
      renderpaymetnfunction(); // ✅ spelling fix

});
/*

loadproducts(()=>{
    loadcart(()=>{
        renderordersummer();
        renderpaymetnfunction(); // ✅ spelling fixed


    })

});
*/

