function marks(a, b, c) {
  let total = a + b + c;
  let average = total / 3;

  return {
    total,
    average
  };
}

let result = marks(80, 90, 70);
console.log("Total:", result.total);
console.log("Average:", result.average);