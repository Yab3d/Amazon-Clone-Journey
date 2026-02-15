import { renderordersummer } from "./chekout/ordersummary.js";
import { renderpaymetnfunction } from "./chekout/paymentsummary.js";
import { loadproducts, loadprouctfetch } from "../data/products.js";
import { loadcart } from "../data/cart.js";

async function loadpage() {
    try {
        //throw 'erroe 1';
        await loadprouctfetch();
        const value = await new Promise((resolve) => {
            loadcart(() => {
                resolve('value 3');
            });
        });





    } catch (error) {
        console.log('please try again')

    }


    renderordersummer();
    renderpaymetnfunction()


}
loadpage();


