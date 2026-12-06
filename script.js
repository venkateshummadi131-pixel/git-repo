
/* INITIALIZE EMAILJS */
emailjs.init({
    publicKey: "yk98WgO23PdB9wt-P"
});

/* GET CONTACT FORM */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const status = document.getElementById("formStatus");

    // Disable button while sending
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    status.textContent = "";

    // GET CUSTOMER DETAILS
    const templateParams = {
        from_name: document.getElementById("name").value.trim(),
        from_email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    // SEND EMAIL
    emailjs.send(
        "service_1xog38d",
        "template_h6xx4ln",
        templateParams
    )

    .then(function(response) {

        status.textContent = "Message sent successfully!";
        status.style.color = "green";

        contactForm.reset();

    })

    .catch(function(error) {

        status.textContent = "Failed to send. Please try again.";
        status.style.color = "red";

        console.error("EmailJS Error:", error);

    })

    .finally(function() {

        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";

    });

});
