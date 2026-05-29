// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Interactive Elements Hover for Cursor
const interactiveElements = document.querySelectorAll('a, button, input, textarea, .glass-card, .logo, i');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.backgroundColor = 'rgba(0, 210, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Typing Effect
const textArray = ["Frontend Developer", "BTech Student", "DSA Learner"];
let textIndex = 0;
let charIndex = 0;
const typeTarget = document.querySelector('.multiple-text');
const typeDelay = 100;
const eraseDelay = 50;
const newTextDelay = 2000; // Delay between current and next text

function type() {
    if (charIndex < textArray[textIndex].length) {
        typeTarget.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typeDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typeTarget.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, eraseDelay);
    } else {
        textIndex++;
        if (textIndex >= textArray.length) textIndex = 0;
        setTimeout(type, typeDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// Toggle Navbar Icon
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Scroll Sections Active Link & Sticky Header
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // Sticky Header
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when click navbar link (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
    const triggerBottom = window.innerHeight / 5 * 4;

    reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < triggerBottom) {
            reveal.classList.add('active');
        }
    });
}
window.addEventListener('scroll', checkReveal);
checkReveal(); // Check on load

// Skill Progress Bar Animation on Scroll
const progressBars = document.querySelectorAll('.progress');
const skillsSection = document.querySelector('.skills');

function checkSkills() {
    if(!skillsSection) return;
    const triggerBottom = window.innerHeight / 5 * 4;
    const sectionTop = skillsSection.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
        progressBars.forEach(bar => {
            bar.classList.add('animated');
        });
    }
}
window.addEventListener('scroll', checkSkills);

// Animated Counters
const counters = document.querySelectorAll('.counter');
const statsSection = document.querySelector('.stats');
let started = false;

function startCounters() {
    if(!statsSection) return;
    const triggerBottom = window.innerHeight / 5 * 4;
    const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < triggerBottom && !started) {
        counters.forEach(counter => {
            counter.innerText = '0';
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const c = +counter.innerText;
                const increment = target / 100;

                if (c < target) {
                    counter.innerText = `${Math.ceil(c + increment)}`;
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target + (target > 50 ? '+' : '');
                }
            };
            updateCounter();
        });
        started = true; // Prevent restarting
    }
}
window.addEventListener('scroll', startCounters);
