function calculateDiscount(product, price) {
  let finalPrice;

  if (price > 1000) {
    finalPrice = price * 0.8;
  } else {
    finalPrice = price * 0.9;
  }

  console.log("Product:", product);
  console.log("Final Price:", finalPrice);
}

calculateDiscount("Shoes", 2000);