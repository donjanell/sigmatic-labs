// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll animations
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
    observer.observe(element);
});

// Contact form submission with reCAPTCHA and bot protection
const contactForm = document.getElementById('contactForm');
const formLoadTime = Date.now(); // Track when form loads
const RECAPTCHA_SITE_KEY = '6LdTJCosAAAAANjuflG7vGi2JZ4Uyo6eMM_u4hWg'; // Replace with your actual site key

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Bot Protection #1: Honeypot field check
    // If the hidden 'website' field is filled, it's a bot
    if (data.website) {
        console.log('Bot detected: Honeypot field filled');
        return false;
    }

    // Bot Protection #2: Time-based validation
    // Humans need at least 3 seconds to fill out the form
    const timeTaken = Date.now() - formLoadTime;
    if (timeTaken < 3000) {
        alert('Please take your time filling out the form.');
        return false;
    }

    // Bot Protection #3: Google reCAPTCHA v3
    try {
        // Execute reCAPTCHA
        const token = await grecaptcha.execute(RECAPTCHA_SITE_KEY, {action: 'submit'});

        // Add reCAPTCHA token to form data
        data.recaptchaToken = token;

        // Remove bot-protection fields before sending
        delete data.website;

        // Disable submit button to prevent multiple submissions
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Send form data to Firebase Cloud Function
        const response = await fetch('https://submitcontactform-yygg4mxatq-uc.a.run.app', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            // Show success message
            alert('Thank you for your message! We will get back to you within 24 hours.');
            contactForm.reset();
        } else {
            // Show error message
            alert(`Error: ${result.error || 'Failed to submit form. Please try again.'}`);
        }

        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;

    } catch (error) {
        console.error('Form submission error:', error);
        alert('There was an error submitting the form. Please try again.');

        // Re-enable submit button
        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});

// Scroll to Cal.com widget
function scrollToCal(e) {
    e.preventDefault();
    document.getElementById('cal').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}
