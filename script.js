function signup() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (!username || !password) {
    document.getElementById("message").innerText = "Fill all fields ❌";
    return;
  }

  let user = {
    username: username,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  document.getElementById("message").innerText = "Signup successful ✅";
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    document.getElementById("message").innerText = "No user found ❌";
    return;
  }

  if (username === storedUser.username && password === storedUser.password) {
    document.getElementById("message").innerText = "Login successful 🎉";
  } else {
    document.getElementById("message").innerText = "Invalid credentials ❌";
  }
}