function main() {

  // 
  function cartOperations() {
    const cart = [
      {name: "Shirt", price: 500, qty: 2},
      {name: "Shoes", price: 1500, qty: 1},
      {name: "Cap", price: 300, qty: 3}
    ];

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const above1000 = cart.filter(item => item.price > 1000);
    const namesUpper = cart.map(item => item.name.toUpperCase());

    console.log(" Cart:");
    console.log({ total, above1000, namesUpper });
  }


  // 
  function studentAnalysis() {
    const students = [
      {name: "Arun", marks: 85},
      {name: "Bala", marks: 45},
      {name: "Charan", marks: 60},
      {name: "Divya", marks: 30}
    ];

    const failed = students.filter(s => s.marks < 50);
    const hasDistinction = students.some(s => s.marks > 80);
    const allPassed = students.every(s => s.marks > 35);
    const firstFailed = students.find(s => s.marks < 50);

    console.log("🎓 Students:");
    console.log({ failed, hasDistinction, allPassed, firstFailed });
  }


  // 
  function employeeAnalysis() {
    const employees = [
      {name: "A", salary: 25000},
      {name: "B", salary: 40000},
      {name: "C", salary: 15000},
      {name: "D", salary: 50000}
    ];

    const increasedSalary = employees.map(e => ({
      ...e,
      salary: e.salary * 1.1
    }));

    const highEarners = employees.filter(e => e.salary > 30000);
    const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
    const sorted = [...employees].sort((a, b) => b.salary - a.salary);

    console.log(" Employees:");
    console.log({ increasedSalary, highEarners, totalSalary, sorted });
  }


  // 
  function productSearch() {
    const products = ["Laptop", "Mobile", "Tablet", "Camera"];

    const exists = products.includes("Mobile");
    const lowerCase = products.map(p => p.toLowerCase());
    const index = products.indexOf("Tablet");
    const joined = products.join("-");

    console.log(" Products:");
    console.log({ exists, lowerCase, index, joined });
  }


  // 
  function calculateAge() {
    const dob = new Date("2003-01-01"); // change DOB here
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    console.log(" Age:");
    console.log(`You are ${age} years old`);
  }


  // 
  function login() {
    const users = [
      {username: "admin", password: "1234"},
      {username: "user", password: "abcd"}
    ];

    const username = "admin";  // change input
    const password = "1234";

    const user = users.find(u => u.username === username);

    if (user && user.password === password) {
      console.log("Login: Login Success ");
    } else {
      console.log(" Login: Invalid Credentials ");
    }
  }


  // 
  function numberAnalysis() {
    const numbers = [10, 15, 20, 25, 30];

    const evens = numbers.filter(n => n % 2 === 0);
    const hasOdd = numbers.some(n => n % 2 !== 0);
    const allEven = numbers.every(n => n % 2 === 0);
    const firstGreater20 = numbers.find(n => n > 20);

    console.log("Numbers:");
    console.log({ evens, hasOdd, allEven, firstGreater20 });
  }


  // 
  function orderAnalysis() {
    const orders = [
      {id: 1, amount: 500, status: "delivered"},
      {id: 2, amount: 1500, status: "pending"},
      {id: 3, amount: 2000, status: "delivered"}
    ];

    const revenue = orders
      .filter(o => o.status === "delivered")
      .reduce((sum, o) => sum + o.amount, 0);

    const pendingOrders = orders.filter(o => o.status === "pending");
    const hasBigOrder = orders.some(o => o.amount > 1000);
    const sorted = [...orders].sort((a, b) => a.amount - b.amount);

    console.log(" Orders:");
    console.log({ revenue, pendingOrders, hasBigOrder, sorted });
  }


  //
  cartOperations();
  studentAnalysis();
  employeeAnalysis();
  productSearch();
  calculateAge();
  login();
  numberAnalysis();
  orderAnalysis();
}


// 
main();