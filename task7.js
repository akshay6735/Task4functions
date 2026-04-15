(function () {
  // 🔹 Task 1: Order System (setTimeout)
  function orderSystem() {
    console.log("Order placed");

    setTimeout(() => {
      console.log("Preparing food");
    }, 2000);

    setTimeout(() => {
      console.log("Food ready");
    }, 4000);

    setTimeout(() => {
      console.log("Delivered");
    }, 5000);
  }

  // 🔹 Task 2: Digital Clock (setInterval)
  function digitalClock() {
    let count = 0;

    const intervalId = setInterval(() => {
      const now = new Date();
      console.log("Time:", now.toLocaleTimeString());
      count++;

      if (count === 10) {
        clearInterval(intervalId);
        console.log("Clock stopped after 10 seconds");
      }
    }, 1000);
  }

  // 🔹 Task 3: Callback Hell Simulation
  function loginUser(callback) {
    setTimeout(() => {
      console.log("User Logged In");
      callback();
    }, 1000);
  }

  function getUserData(callback) {
    setTimeout(() => {
      console.log("User Data Fetched");
      callback();
    }, 1000);
  }

  function getUserPosts(callback) {
    setTimeout(() => {
      console.log("User Posts Fetched");
      callback();
    }, 1000);
  }

  function runCallbackHell() {
    loginUser(() => {
      getUserData(() => {
        getUserPosts(() => {
          // Done
        });
      });
    });
  }

  // 🔹 Task 4: Fake API Promise
  function getProducts() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = true; // change to false to test error

        if (success) {
          resolve([
            { id: 1, name: "Laptop" },
            { id: 2, name: "Phone" },
            { id: 3, name: "Tablet" },
          ]);
        } else {
          reject("API Failed");
        }
      }, 2000);
    });
  }

  function runPromiseTask() {
    getProducts()
      .then((products) => {
        console.log("Products:", products);
      })
      .catch((error) => {
        console.log("Error:", error);
      })
      .finally(() => {
        console.log("Request Completed");
      });
  }

  // ▶ Run all tasks
  orderSystem();
  digitalClock();
  runCallbackHell();
  runPromiseTask();
})();