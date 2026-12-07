// Welcome message
console.log("Welcome to Marvellous' Portfolio!");

// Button interaction
const projectButton = document.querySelector("#home a");

projectButton.addEventListener("click", function() {
    alert("Thanks for checking out my projects!");
});const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for contacting me! Your message has been received.");

    contactForm.reset();
});