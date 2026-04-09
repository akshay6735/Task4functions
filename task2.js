function payment(amount, callback) {
  console.log(`Payment of ${amount} successful`);
  callback();
}

function orderSuccess() {
  console.log("Order delivered");
}

function placeOrder(callback) {
  console.log("Order placed");
  callback(500, orderSuccess);
}

placeOrder(payment);