let correctPassword = "1234";
let attempts = 0;

while (attempts < 3) {
  attempts++;
  console.log("Attempt", attempts);

  let entered = "1234"; // simulate input

  if (entered === correctPassword) {
    console.log("Login success");
    break;
  }
}