function emi(p) {
  return function (r) {
    return function (t) {
      return (p * r * t) / 100;
    };
  };
}

console.log("EMI:", emi(10000)(2)(12));