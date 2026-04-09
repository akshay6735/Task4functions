let cart = [100, 200, 300, 400];
let total = 0;

for (let price of cart) {
  total += price;
}

console.log("Total Bill:", total);