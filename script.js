// Typed.js animation
var typed = new Typed('#element', {
    strings: ['Engineer specializing in Electronics and Communication'],
    typeSpeed: 30,
});

// EmailJS initialization
(function () {
    emailjs.init("iDbX3-HQfOEZHjZNv"); // Your public key
})();

// Contact form submission handler
window.onload = function () {
    document.getElementById("contact-form").addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm("service_jlaskw2", "template_7fjg8mm", this)
            .then(function () {
                alert("✅ Message sent successfully!");
                document.getElementById("contact-form").reset();
            }, function (error) {
                alert("❌ Failed to send message. Please try again.");
                console.log(error);
            });
    });
};
