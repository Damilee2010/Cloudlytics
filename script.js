// Initialize data
const pricingPlans = [
    {
        "id": "starter",
        "name": "Starter",
        "price": 19,
        "features": [
            "Up to 10,000 monthly visits",
            "Basic analytics dashboard",
            "Email support",
            "No API access",
            "No custom reports"
        ]
    },
    {
        "id": "professional",
        "name": "Professional",
        "price": 49,
        "features": [
            "Up to 100,000 monthly visits",
            "Advanced analytics dashboard",
            "Priority email & chat support",
            "Basic API access",
            "Custom reports"
        ]
    },
    {
        "id": "enterprise",
        "name": "Enterprise",
        "price": 199,
        "features": [
            "Unlimited monthly visits",
            "Enterprise analytics dashboard",
            "24/7 phone & chat support",
            "Full API access",
            "Custom reports & integrations"
        ]
    }
];

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // FAQ toggle functionality
    const faqToggles = document.querySelectorAll('.faq-toggle');
    if (faqToggles) {
        faqToggles.forEach(button => {
            button.addEventListener('click', () => {
                const card = button.parentElement;
                card.classList.toggle('active');
                
                const icon = button.querySelector('i');
                if (icon) {
                    if (card.classList.contains('active')) {
                        icon.classList.remove('fa-chevron-down');
                        icon.classList.add('fa-chevron-up');
                    } else {
                        icon.classList.remove('fa-chevron-up');
                        icon.classList.add('fa-chevron-down');
                    }
                }
            });
        });
    }

    // Form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const plan = document.getElementById('plan').value;
            
            console.log('Signup submitted:', { name, email, plan });
            alert(`Thanks for signing up, ${name}! Your ${plan} plan trial has started. Check your email for confirmation.`);
            this.reset();
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    if (anchorLinks) {
        anchorLinks.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Sticky header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
            }
        });
    }
});