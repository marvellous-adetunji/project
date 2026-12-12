
// Welcome message
console.log("Welcome to Marvellous' Portfolio!");

// Project button interaction
const projectButton = document.querySelector("#home a");

if (projectButton) {
    projectButton.addEventListener("click", function() {
        console.log("Visitor is exploring my projects.");
    });
}

// Contact form interaction
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for your message! This form is currently a demo.");

        contactForm.reset();
    });
}
