const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("passwordInput");
const eyeIcon = document.getElementById("eyeIcon");
const loginForm = document.getElementById("loginForm");

togglePassword.addEventListener("click", function () {
  // Toggle the icon class for visual feedback
  eyeIcon.classList.toggle("fa-eye-slash");
  eyeIcon.classList.toggle("fa-eye");

  // Toggle the password field type
  const type =
    passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.querySelector('input[type="email"]').value;
  const password = passwordInput.value;
  console.log("Login attempt:", { email, password });
  alert("Login submitted! (Check console for details)");
});
