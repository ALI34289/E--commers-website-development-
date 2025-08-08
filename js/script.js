/*!
*   Jules's Fine Digital Goods - Custom Script
*/
// A simple console log to confirm the script is loaded
console.log("Jules's Fine Digital Goods script is loaded and running.");

window.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', event => {
            // Prevent the form from submitting
            event.preventDefault();

            // Check if the form is valid
            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                contactForm.classList.add('was-validated');
            } else {
                // If the form is valid, we can get the data
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;

                // For this demonstration, we'll just log it to the console
                // and show a success message.
                console.log('Form Submitted Successfully');
                console.log('Name:', name);
                console.log('Email:', email);
                console.log('Message:', message);

                // You could replace this with an AJAX call to a server

                // Provide feedback to the user
                const submitButton = document.getElementById('submitButton');
                submitButton.disabled = true;
                submitButton.textContent = 'Thank you!';

                // Reset the form after a short delay
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                    submitButton.disabled = false;
                    submitButton.textContent = 'Submit';
                }, 3000);
            }
        });
    }
});
