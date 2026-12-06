const contactForm = document.querySelector("#contact form");

if (contactForm) {
    contactForm.addEventListener("submit", function() {
        console.log("Sending message...");
    });
}
