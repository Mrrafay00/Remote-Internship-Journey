document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scrolling for "Apply Now" button ---
    const applyButton = document.querySelector('.btn-apply');
    if (applyButton) {
        applyButton.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor behavior
            const targetId = this.getAttribute('href'); // Get the href value (#contact)
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth' // Smooth scroll effect
                });
            }
        });
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            let isValid = true;
            let errorMessage = '';

            // Validate Name
            if (nameInput.value.trim() === '') {
                isValid = false;
                errorMessage += 'Name is required.\n';
                nameInput.classList.add('error'); // Add error class for styling
            } else {
                nameInput.classList.remove('error');
            }

            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                isValid = false;
                errorMessage += 'Email is required.\n';
                emailInput.classList.add('error');
            } else if (!emailPattern.test(emailInput.value.trim())) {
                isValid = false;
                errorMessage += 'Please enter a valid email address.\n';
                emailInput.classList.add('error');
            } else {
                emailInput.classList.remove('error');
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                isValid = false;
                errorMessage += 'Message is required.\n';
                messageInput.classList.add('error');
            } else {
                messageInput.classList.remove('error');
            }

            // Display message based on validation result
            if (!isValid) {
                formMessage.textContent = errorMessage.trim();
                formMessage.className = 'form-message error'; // Apply error styling
                formMessage.style.display = 'block'; // Show the message
            } else {
                // If all good, simulate form submission success
                formMessage.textContent = 'Application submitted successfully! We will get back to you soon.';
                formMessage.className = 'form-message success'; // Apply success styling
                formMessage.style.display = 'block'; // Show the message

                // Clear the form fields after successful submission
                contactForm.reset();

                // Optionally hide the message after a few seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.classList.remove('success');
                }, 5000);
            }
        });
    }

    // --- Scroll-to-Top Button ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Show button after scrolling 300px down
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top when button is clicked
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scroll to the top
            });
        });
    }
});