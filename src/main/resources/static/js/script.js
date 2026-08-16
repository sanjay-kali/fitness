// =========================================
// FITNESS TRACKER
// script.js
// =========================================

// -----------------------------
// Welcome Message
// -----------------------------
window.onload = function () {
    console.log("Fitness Tracker Loaded Successfully!");
};

// -----------------------------
// Get Started Button
// -----------------------------
const startBtn = document.getElementById("startBtn");

// -----------------------------
// Login Button
// -----------------------------
const loginBtn = document.querySelector(".login");

if (loginBtn) {
    loginBtn.addEventListener("click", function () {
        alert("Login page will be added in the next step.");
    });
}

// -----------------------------
// Register Button
// -----------------------------
const registerBtn = document.querySelector(".register");

if (registerBtn) {
    registerBtn.addEventListener("click", function () {
        alert("Register page will be added in the next step.");
    });
}

// -----------------------------
// Contact Form Validation
// -----------------------------
const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        const name = document.querySelector('input[type="text"]').value.trim();
        const email = document.querySelector('input[type="email"]').value.trim();
        const message = document.querySelector("textarea").value.trim();

        if (name === "" || email === "" || message === "") {
            e.preventDefault();
            alert("Please fill in all the fields.");

        }

    });

}

// -----------------------------
// Smooth Scroll for Navigation
// -----------------------------
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId.startsWith("#")) {

            e.preventDefault();

            const section = document.querySelector(targetId);

            if (section) {

                section.scrollIntoView({

                    behavior: "smooth"

                });

            }

        }

    });

});

// -----------------------------
// Navbar Shadow While Scrolling
// -----------------------------
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.6)";

    } else {

        header.style.boxShadow = "none";

    }

});

// -----------------------------
// Feature Card Hover Animation
// -----------------------------
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform = "translateY(0px)";

    });

});

// -----------------------------
// Statistics Counter Animation
// -----------------------------
const counters = document.querySelectorAll(".box h2");

counters.forEach(function (counter) {

    const targetText = counter.innerText;

    const target = parseInt(targetText.replace(/\D/g, ""));

    if (!isNaN(target)) {

        let count = 0;

        const increment = Math.ceil(target / 100);

        const updateCounter = () => {

            count += increment;

            if (count >= target) {

                counter.innerText = targetText;

            } else {

                if (targetText.includes("%")) {

                    counter.innerText = count + "%";

                } else if (targetText.includes("K")) {

                    counter.innerText = count + "K+";

                } else {

                    counter.innerText = count;

                }

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    }

});

// -----------------------------
// Reveal Sections on Scroll
// -----------------------------
const sections = document.querySelectorAll("section");

const revealSection = () => {

    sections.forEach(function (section) {

        const position = section.getBoundingClientRect().top;

        const screenPosition = window.innerHeight - 100;

        if (position < screenPosition) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";

        }

    });

};

sections.forEach(function (section) {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "1s";

});

window.addEventListener("scroll", revealSection);

revealSection();S