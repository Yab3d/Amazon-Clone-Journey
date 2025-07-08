import { renderordersummer } from "./chekout/ordersummary.js";
import { renderpaymetnfunction } from "./chekout/paymentsummary.js";
import { loadproducts } from "../data/products.js";
//'import '../data/cart-class.js';
//import '../data/bakend-practice.js'
loadproducts(()=>{
renderordersummer();
renderpaymetnfunction(); // ✅ spelling fixed

});


