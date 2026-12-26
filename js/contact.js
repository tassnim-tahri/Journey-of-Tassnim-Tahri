function sendEmail(event) {
    event.preventDefault();
    const form = document.getElementById('contact-form');
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    

    const params = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };
    emailjs.send(
        "creative_thing",
        "admin_message",
        params,
        "CC4hJDU1DbIAiyDpT"
    )
    .then(() => {
        alert("Message sent successfully!");
        document.querySelector("#contact-form").reset();
    })
    .catch((error) => {
        console.error("EmailJS error:", error);
        alert("Failed to send the message. Please try again.");
    });
}