import { renderordersummer } from "./chekout/ordersummary.js";
import { renderpaymetnfunction } from "./chekout/paymentsummary.js";
import { loadproducts,loadprouctfetch } from "../data/products.js";
import { loadcart } from "../data/cart.js";
//'import '../data/cart-class.js';
//import '../data/bakend-practice.js'

async function loadpage(){
   

    await loadprouctfetch();
  const value = await new Promise((resolve)=>{
             loadcart(()=>{
                resolve('value 3');
             }); // ✅ spelling fixed
    });
    renderordersummer();
    renderpaymetnfunction()
    
    
}
loadpage();
/*
Promise.all([
  loadprouctfetch(),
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

