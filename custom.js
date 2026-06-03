// AOS Initialization
AOS.init({
    duration: 1000,
    once: true
});

// Counter Animation
function animateCounter(id, target, speed) {
    let count = 0;

    const interval = setInterval(() => {
        if (count < target) {
            count++;
            document.getElementById(id).innerText = count;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

// Counter Values
animateCounter('courseCount', 50, 50);
animateCounter('studentCount', 210, 20);

// Back To Top Button
window.onscroll = () => {
    const scrollY = window.scrollY;
    const topBtn = document.getElementById("backToTop");

    if (topBtn) {
        topBtn.style.display = scrollY > 300 ? "block" : "none";
    }
};

document.getElementById("backToTop")?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Testimonial Slider
const wrapper = document.getElementById('testimonialWrapper');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;
const totalSteps = 3;

function moveToSlide(index) {

    if (index >= totalSteps) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSteps - 1;
    } else {
        currentSlide = index;
    }

    const isMobile = window.innerWidth <= 768;
    const shiftMultiplier = isMobile
        ? currentSlide * 100
        : currentSlide * 50;

    if (wrapper) {
        wrapper.style.transform =
            `translateX(-${shiftMultiplier}%)`;
    }

    dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Responsive Slider
window.addEventListener('resize', () => {
    moveToSlide(currentSlide);
});

// Auto Slide
let autoSlideInterval = setInterval(() => {
    moveToSlide(currentSlide + 1);
}, 5000);

// Manual Slide
function userChangeSlide(index) {

    clearInterval(autoSlideInterval);

    moveToSlide(index);

    autoSlideInterval = setInterval(() => {
        moveToSlide(currentSlide + 1);
    }, 5000);
}

// Dot Controls
dots.forEach((dot, idx) => {
    dot.setAttribute(
        'onclick',
        `userChangeSlide(${idx})`
    );
});