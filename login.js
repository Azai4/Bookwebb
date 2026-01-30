// LOGIN HANDLER
const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // BASIC validation (front-end only)
    if (email === "" || password === "") {
      alert("Please enter your login details");
      return;
    }

    // Fake authentication success
    localStorage.setItem("userLoggedIn", "true");

    // Redirect after login
    window.location.href = "books.html";
  });
}
