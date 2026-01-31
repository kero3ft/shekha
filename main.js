// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Animations on Scroll with Stagger
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;
    
    revealElements.forEach((el, index) => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
            // Add a small delay for staggered effect if they are in the same grid
            const delay = el.parentElement.classList.contains('services-grid') ? (index % 4) * 0.2 : 0;
            el.style.transitionDelay = `${delay}s`;
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Trigger on load too

// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Smooth Scrolling for Nav Links & Close Mobile Menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        item.classList.toggle('active');
    });
});

// Copy Number Functionality
function copyNumber() {
    const number = "01105752426";
    const tempInput = document.createElement("input");
    tempInput.value = number;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    
    const msg = document.getElementById('copy-msg');
    msg.innerText = "تم النسخ بنجاح!";
    msg.style.color = "#25d366";
    setTimeout(() => {
        msg.innerText = "اضغط للنسخ";
        msg.style.color = "";
    }, 2000);
}
