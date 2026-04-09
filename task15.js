function* offerGenerator() {
  yield "10% OFF";
  yield "20% OFF";
  yield "Free Delivery";
}

let g = offerGenerator();

let res = g.next();

while (!res.done) {
  console.log(res.value);
  res = g.next();
}

if (res.done) {
  console.log("All offers expired");
}