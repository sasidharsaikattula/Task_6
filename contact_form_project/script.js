// script.js

// Get form elements
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Get error message elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

// Email Regex for validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Validate Name
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
    }

    // Validate Email
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    // Validate Message
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message is required.";
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message should be at least 10 characters.";
        isValid = false;
    }

    // If valid, show success message
    if (isValid) {
        successMessage.textContent = "Form submitted successfully!";
        form.reset(); // Clear form fields
    }
});
