// ================= TASK 1 =================
function taskCartSystem() {
  let cartA = [
    {name: "Shirt", price: 500},
    {name: "Shoes", price: 1500}
  ];

  let cartB = [
    {name: "Watch", price: 2000}
  ];

  let combinedCart = [...cartA, ...cartB];

  combinedCart.push({name: "Cap", price: 300});
  combinedCart.pop();

  let cartTotal = combinedCart.reduce((sum, product) => sum + product.price, 0);

  console.log("Task 1:", combinedCart, "Total:", cartTotal);
}


// ================= TASK 2 =================
function taskUserProfile() {
  let userData = {
    name: "Akshay",
    role: "Trainee",
    salary: 20000
  };

  let updateData = {
    role: "Developer",
    salary: 50000
  };

  let mergedProfile = {...userData, ...updateData};

  let {name: userName, role: userRole, salary: userSalary} = mergedProfile;

  console.log(`Task 2: ${userName} is now a ${userRole} earning ${userSalary}`);
}


// ================= TASK 3 =================
function teamScoreSystem(teamLabel, ...scoreList) {
  let totalScore = scoreList.reduce((sum, val) => sum + val, 0);
  let highestScore = Math.max(...scoreList);

  console.log("Task 3:", teamLabel);
  console.log("Scores:", scoreList);
  console.log("Total:", totalScore);
  console.log("Highest:", highestScore);
}


// ================= TASK 4 =================
function taskNestedData() {
  let apiResponse = {
    user: {
      name: "Aks",
      address: {
        city: "Hyderabad",
        pincode: 500070
      }
    }
  };

  let {
    user: {
      name: apiName,
      address: { city: apiCity, pincode: apiPincode }
    }
  } = apiResponse;

  console.log(`Task 4: ${apiName} lives in ${apiCity} - ${apiPincode}`);
}


// ================= TASK 5 =================
function taskArrayDashboard() {
  let userList = ["A", "B", "C", "D", "E"];

  userList.splice(2, 2, "X", "Y");

  let topThreeUsers = userList.slice(0, 3);
  let checkB = userList.includes("B");
  let indexOfE = userList.indexOf("E");

  console.log("Task 5:", userList);
  console.log("Top 3:", topThreeUsers);
  console.log("Has B:", checkB);
  console.log("Index of E:", indexOfE);
}


// ================= TASK 6 =================
function taskDataCleaning() {
  let rawData = [1, 2, [3, 4, [5]], null, undefined, "hello"];

  let flattenedData = rawData.flat(Infinity);
  let cleanedData = flattenedData.filter(item => item != null);

  console.log("Task 6:", cleanedData);
}


// ================= TASK 7 =================
function taskSortingFix() {
  let priceList = [1000, 200, 50, 5000];

  priceList.sort((a, b) => a - b);

  console.log("Task 7 Sorted:", priceList);
}


// ================= TASK 8 =================
function taskAnalytics() {
  let orderList = [
    {id:1, amount:100},
    {id:2, amount:200},
    {id:3, amount:300}
  ];

  let revenueTotal = orderList.reduce((sum, order) => sum + order.amount, 0);
  let averageValue = revenueTotal / orderList.length;

  console.log("Task 8 Total:", revenueTotal);
  console.log("Task 8 Average:", averageValue);
}


// ================= TASK 9 =================
function taskInventorySystem() {
  let stockItems = ["Pen", "Book"];

  stockItems.push("Pencil");
  stockItems.pop();

  let bookIndex = stockItems.indexOf("Book");
  if (bookIndex !== -1) {
    stockItems.splice(bookIndex, 1, "Notebook");
  }

  let hasPen = stockItems.includes("Pen");

  let newStockItems = ["Eraser", "Scale"];
  let finalInventory = [...stockItems, ...newStockItems];

  console.log("Task 9:", finalInventory);
  console.log("Has Pen:", hasPen);
}


// ================= TASK 10 =================
function processDataFinal(...inputData) {
  let resultArray = inputData
    .flat(Infinity)
    .filter((val, idx, arr) => arr.indexOf(val) === idx)
    .sort((a, b) => a - b);

  console.log("Task 10:", resultArray);
}


// ================= MAIN FUNCTION =================
function main() {
  taskCartSystem();
  taskUserProfile();
  teamScoreSystem("Warriors", 10, 20, 30, 40);
  taskNestedData();
  taskArrayDashboard();
  taskDataCleaning();
  taskSortingFix();
  taskAnalytics();
  taskInventorySystem();
  processDataFinal(1, 2, [3, 4], [5, [6]]);
}

main();