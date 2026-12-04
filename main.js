/* =========================================================
   AGRIAI — MAIN JAVASCRIPT
   File: frontend/js/main.js

   Purpose:
   - Navigation
   - Mobile menu
   - Scroll behavior
   - Active navigation
   - Basic UI interactions

   Advanced animations will NOT go here.
   Anime.js → animations/anime-effects.js
   GSAP     → animations/gsap-effects.js
   Three.js → animations/three-scene.js
========================================================= */


/* =========================================================
   01. DOM ELEMENTS
========================================================= */

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");


/* =========================================================
   02. MOBILE MENU
========================================================= */

if (mobileMenuBtn && navLinks) {

    mobileMenuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("mobile-active");

        mobileMenuBtn.classList.toggle("active");

    });

}


/* =========================================================
   03. CLOSE MOBILE MENU AFTER CLICK
========================================================= */

if (navLinks) {

    const links = navLinks.querySelectorAll("a");

    links.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-active");

            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove("active");
            }

        });

    });

}


/* =========================================================
   04. NAVBAR SCROLL EFFECT
========================================================= */

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================================
   05. SMOOTH ANCHOR NAVIGATION
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        const headerHeight = 78;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =========================================================
   06. ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-links a");


function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* =========================================================
   07. REVEAL ELEMENTS
========================================================= */

/*
    This is intentionally simple.

    Later:
    GSAP + ScrollTrigger will handle the
    advanced scroll animations.

    For now, this provides a lightweight
    fallback interaction.
*/

const revealElements = document.querySelectorAll(
    ".feature-card, .process-step, .technology-list div"
);


function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {

            element.classList.add("revealed");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);

window.addEventListener(
    "load",
    revealOnScroll
);


/* =========================================================
   08. CTA BUTTON INTERACTION
========================================================= */

const primaryButtons =
    document.querySelectorAll(".primary-btn");


primaryButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

        const href = button.getAttribute("href");

        if (!href || href === "#") {

            event.preventDefault();

            console.log(
                "AgriAI: Getting started..."
            );

        }

    });

});


/* =========================================================
   09. PAGE LOAD
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

    console.log(
        "AgriAI platform initialized."
    );

});


/* =========================================================
   10. RESIZE HANDLER
========================================================= */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        /*
            Reserved for future responsive
            animation recalculation.
        */

        console.log(
            "AgriAI layout recalculated."
        );

    }, 200);

});