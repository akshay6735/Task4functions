let employees = [
  { name: "Navi", salary: 50000 },
  { name: "John", salary: 70000 }
];

for (let emp of employees) {
  if (emp.salary > 60000) {
    console.log(emp.name, "- High Salary");
  } else {
    console.log(emp.name, "- Normal Salary");
  }
}