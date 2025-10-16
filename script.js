document.addEventListener("DOMContentLoaded", function() {
    let currentUser = null;

    const signupPage = document.getElementById("signupPage");
    const loginPage = document.getElementById("loginPage");
    const dashboardPage = document.getElementById("dashboardPage");

    const signupBtn = document.getElementById("signupBtn");
    const loginBtn = document.getElementById("loginBtn");
    const submitTxBtn = document.getElementById("submitTxBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    const toLogin = document.getElementById("toLogin");
    const toSignup = document.getElementById("toSignup");

    function getUsers() {
      return JSON.parse(localStorage.getItem("users")) || {};
    }

    function saveUsers(users) {
      localStorage.setItem("users", JSON.stringify(users));
    }

    function showSignup() {
      signupPage.classList.remove("hidden");
      loginPage.classList.add("hidden");
      dashboardPage.classList.add("hidden");
      clearInputs();
    }

    function showLogin() {
      signupPage.classList.add("hidden");
      loginPage.classList.remove("hidden");
      dashboardPage.classList.add("hidden");
      clearInputs();
    }

    function showDashboard() {
      signupPage.classList.add("hidden");
      loginPage.classList.add("hidden");
      dashboardPage.classList.remove("hidden");
    }

    function clearInputs() {
      document.querySelectorAll("input").forEach(input => input.value = "");
    }

    function loadUserData() {
      const users = getUsers();
      const user = users[currentUser];
      if (!user) {
        alert("User data missing. Please login again.");
        logout();
        return;
      }
      document.getElementById("welcomeUser").innerText = `Welcome, ${currentUser}`;
      document.getElementById("balance").innerText = user.balance.toFixed(2);
      const historyDiv = document.getElementById("history");
      historyDiv.innerHTML = "<h3>Transaction History</h3>";
      user.transactions.forEach(tx => addHistoryItem(tx.type, tx.amount));
    }

    function addHistoryItem(type, amount) {
      const div = document.createElement("div");
      div.classList.add("history-item", type);
      div.innerText = `${type.toUpperCase()}: ₹${amount.toFixed(2)}`;
      document.getElementById("history").appendChild(div);
    }

    signupBtn.addEventListener("click", function() {
      const username = document.getElementById("signupUser").value.trim();
      const password = document.getElementById("signupPass").value.trim();
      if (!username || !password) {
        alert("Please fill all fields!");
        return;
      }
      const users = getUsers();
      if (users[username]) {
        alert("Username already exists!");
        return;
      }
      users[username] = { password, balance: 0, transactions: [] };
      saveUsers(users);
      alert("Account created successfully!");
      currentUser = username;
      localStorage.setItem("currentUser", currentUser);
      loadUserData();
      showDashboard();
    });

    loginBtn.addEventListener("click", function() {
      const username = document.getElementById("loginUser").value.trim();
      const password = document.getElementById("loginPass").value.trim();
      const users = getUsers();
      if (!users[username] || users[username].password !== password) {
        alert("Invalid login credentials!");
        return;
      }
      currentUser = username;
      localStorage.setItem("currentUser", currentUser);
      loadUserData();
      showDashboard();
    });

    submitTxBtn.addEventListener("click", function() {
      const type = document.getElementById("type").value;
      const amount = parseFloat(document.getElementById("amount").value);
      const users = getUsers();
      const user = users[currentUser];
      if (isNaN(amount) || amount <= 0) {
        alert("Enter a valid amount!");
        return;
      }
      if (type === "withdraw" && amount > user.balance) {
        alert("Insufficient balance!");
        return;
      }
      if (type === "deposit") user.balance += amount;
      else user.balance -= amount;
      user.transactions.push({ type, amount });
      users[currentUser] = user;
      saveUsers(users);
      loadUserData();
      document.getElementById("amount").value = "";
    });

    logoutBtn.addEventListener("click", function() {
      localStorage.removeItem("currentUser");
      currentUser = null;
      showLogin();
    });

    toLogin.addEventListener("click", function(e) {
      e.preventDefault();
      showLogin();
    });

    toSignup.addEventListener("click", function(e) {
      e.preventDefault();
      showSignup();
    });

    // Initialization
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      currentUser = savedUser;
      loadUserData();
      showDashboard();
    } else {
      showLogin();
    }
  });