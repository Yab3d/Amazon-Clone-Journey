import { formatcurrency } from "../scripts/utils/many.js";
export function grtproduct(productId) {
  let matchingproduct;
  products.forEach((product) => {
    if (product.id === productId) {
      matchingproduct = product;
    }
  });
  return matchingproduct;
}
class Product {
  id;
  image;
  name;
  rating;
  priceCents;

  constructor(productdetails) {
    this.id = productdetails.id;
    this.image = productdetails.image;
    this.name = productdetails.name;
    this.rating = productdetails.rating;
    this.priceCents = productdetails.priceCents;

  }

  getstarsurl() {
    return `images/ratings/rating-${this.rating.stars * 10
      }.png`;

  }
  getprice() {
    return `$${formatcurrency(this.priceCents)}`;
  }





  extrainfohtml() {
    return ``;
  }
}
class clothing extends Product {
  sizeChartLink;


  constructor(productdetails) {
    super(productdetails);
    this.sizeChartLink = productdetails.sizeChartLink;

  }
  extrainfohtml() {
    return `

<a href="${this.sizeChartLink}" target="_blank">size chart</a>

`;
  }


}




export let products = [];

export function loadprouctfetch() {
  const promise = fetch('https://supersimplebackend.dev/products').then((response) => {
    return response.json();
  }).then((productsdata) => {
    products = productsdata.map((productdetails) => {
      if (productdetails.type === 'clothing') {
        return new clothing(productdetails);

      }
      return new Product(productdetails);

    });


    console.log('load products');

  }).catch(() => {
    console.log('please try again');

  });
  return promise;

}

export function loadproducts(fun) {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {

    products = JSON.parse(xhr.response).map((productdetails) => {
      if (productdetails.type === 'clothing') {
        return new clothing(productdetails);

      }
      return new Product(productdetails);

    });


    console.log('load products');
    fun();
  });

  xhr.addEventListener('error', (error) => {
    console.log('please try again');
  });
  xhr.open('GET', 'https://supersimplebackend.dev/products');
  xhr.send();
}


