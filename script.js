//Task-1
const form = document.getElementById("myForm");
form.addEventListener("submit", function (event) {
  //prevent the default form
  event.preventDefault();
  alert("Form Submitted Successfully!");
});

//Task-2
// Get the form element
const myForm2 = document.getElementById("myForm2");

myForm2.addEventListener("submit", function (event) {
  // 1. Always prevent page reload first
  event.preventDefault();

  // Get the input value
  const nameInput = document.getElementById("name2").value.trim();
  const emailInput = document.getElementById("email2").value.trim();

  // 2. If input field is empty
  if (nameInput === "") {
    alert("Name is required");
  } else if (emailInput === "") {
    alert("Email is required");
  }
  // 3. If not empty
  else {
    alert("Form Submitted Successfully");
  }
});

//Task-3
const myForm3 = document.getElementById("emailForm");
const input = document.getElementById("emailInput");
const messageArea = document.getElementById("messageArea");

myForm3.addEventListener("submit", function (e) {
  e.preventDefault();
  if (input.value.includes("@")) {
    messageArea.textContent = "Valid Email";
    messageArea.style.color = "green";
  } else {
    messageArea.textContent = "Invalid Email";
    messageArea.style.color = "red";
  }
});

//Task-4
const myForm4 = document.getElementById("emailPasswordForm");
myForm4.addEventListener("submit", function (event) {
  event.preventDefault();

  const userEmail = document.getElementById("userEmail").value;
  const userPassword = document.getElementById("userPass").value;
  if (!userEmail.includes("@")) {
    alert("Please enter a valid email address.");
    return;
  }
  //password validation
  if (userPassword.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }
  //if both email and password are valid checks pass
  alert("Form submitted successfully!");
});

//task-5
const form5 = document.getElementById("registrationForm");
const emailInput = document.getElementById("userEmail");
const passInput = document.getElementById("userPass");
const feedback = document.getElementById("feedback");

// Logic to clear the message when the user starts fixing the input
const clearMessage = () => {
  feedback.textContent = "";
};

emailInput.addEventListener("input", clearMessage);
passInput.addEventListener("input", clearMessage);

form5.addEventListener("submit", function (event) {
  event.preventDefault();

  // Reset styles
  feedback.style.color = "red";

  // 1. Validate Email
  if (!emailInput.value.includes("@")) {
    feedback.textContent = "Invalid Email: Missing '@' symbol.";
    return;
  }

  // 2. Validate Password
  if (passInput.value.length < 6) {
    feedback.textContent = "Password must be at least 6 characters.";
    return;
  }

  // 3. Success State
  feedback.style.color = "green";
  feedback.textContent = "Registration successful!";
});

//task-6
const form6 = document.getElementById("registrationForm");
const feedback2 = document.getElementById("feedback");

// 2. Logic to clear error messages when the reset button is clicked
form.addEventListener("reset", () => {
  feedback2.textContent = "";
  feedback2.style.color = "red"; // Reset style to default error color
});

// ... (previous validation logic for 'submit' remains the same)


//Final Combined Code for Tasks 1-6

const userForm = document.getElementById("registrationForm");
const errorDisplay = document.getElementById("errorMessage");
const resetBtn = document.getElementById("resetBtn");

userForm.addEventListener("submit", function (event) {
  // Task 1: Prevent page reload
  event.preventDefault();

  // Clear previous error messages
  errorDisplay.textContent = "";

  // Get values
  const nameValue = document.getElementById("name").value;
  const emailValue = document.getElementById("email").value;
  const passwordValue = document.getElementById("password").value;

  // Task 2: Required Field Validation (Name)
  if (nameValue.trim() === "") {
    errorDisplay.textContent = "Name is required";
    alert("Name is required");
    return;
  }

  // Task 3: Email Validation
  if (!emailValue.includes("@")) {
    errorDisplay.textContent = "Invalid Email";
    alert("Invalid Email");
    return;
  }

  // Task 4: Password Length Check
  if (passwordValue.length < 6) {
    errorDisplay.textContent = "Password must be at least 6 characters";
    alert("Password must be at least 6 characters");
    return;
  }

  // Success Case (If all checks pass)
  alert("Form Submitted Successfully");
  errorDisplay.textContent = ""; // Clear error message on success
});

// Task 6: Reset Functionality
resetBtn.addEventListener("click", function () {
  userForm.reset(); // Clears all input fields
  errorDisplay.textContent = ""; // Clears error message
});