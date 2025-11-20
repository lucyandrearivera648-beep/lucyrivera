// Simple login/signup demo
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  if (localStorage.getItem(user) === pass) {
    window.location.href = "home.html";
  } else {
    alert("Invalid credentials or user not signed up.");
  }
}

    function signup() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  localStorage.setItem(user, pass);
  alert("Signup successful! You can now login.");
