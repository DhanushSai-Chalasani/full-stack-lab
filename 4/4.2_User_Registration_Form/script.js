const form = document.getElementById("registrationForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (password.value.length < 6) {
    message.textContent = "Password must contain at least 6 characters.";
    password.focus();
    return;
  }

  if (password.value !== confirmPassword.value) {
    message.textContent = "The passwords do not match. Please try again.";
    confirmPassword.focus();
    return;
  }

  message.textContent = "Validation successful! This demonstration form does not save account details.";
});

form.addEventListener("reset", function () {
  message.textContent = "";
});
