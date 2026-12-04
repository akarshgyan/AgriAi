/* =========================================================
   AGRIAI — ANIME.JS EFFECTS
   File: animations/anime-effects.js

   Purpose:
   - Hero entrance animation
   - Farm card movement
   - Crop stagger animation
   - Metric animations
   - Floating insight animation
   - AI visual effects

   IMPORTANT:
   This file contains animation logic ONLY.
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CHECK ANIME.JS
    ===================================================== */

    if (typeof anime === "undefined") {

        console.warn(
            "Anime.js is not loaded."
        );

        return;

    }


    /* =====================================================
       01. HERO BADGE
    ===================================================== */

    const heroBadge =
        document.querySelector(".hero-badge");

    if (heroBadge) {

        anime({
            targets: heroBadge,

            opacity: [0, 1],

            translateY: [-15, 0],

            duration: 700,

            easing: "easeOutCubic"
        });

    }


    /* =====================================================
       02. HERO TITLE
    ===================================================== */

    const heroTitle =
        document.querySelector(".hero h1");

    if (heroTitle) {

        anime({
            targets: heroTitle,

            opacity: [0, 1],

            translateY: [35, 0],

            duration: 900,

            delay: 180,

            easing: "easeOutExpo"
        });

    }


    /* =====================================================
       03. HERO DESCRIPTION
    ===================================================== */

    const heroDescription =
        document.querySelector(".hero-description");

    if (heroDescription) {

        anime({
            targets: heroDescription,

            opacity: [0, 1],

            translateY: [25, 0],

            duration: 800,

            delay: 350,

            easing: "easeOutCubic"
        });

    }


    /* =====================================================
       04. HERO BUTTONS
    ===================================================== */

    const heroButtons =
        document.querySelectorAll(".hero-actions a");

    if (heroButtons.length) {

        anime({
            targets: heroButtons,

            opacity: [0, 1],

            translateY: [20, 0],

            delay: anime.stagger(100, {
                start: 500
            }),

            duration: 700,

            easing: "easeOutCubic"
        });

    }


    /* =====================================================
       05. HERO STATS
    ===================================================== */

    const heroStats =
        document.querySelectorAll(".hero-stat");

    if (heroStats.length) {

        anime({
            targets: heroStats,

            opacity: [0, 1],

            translateY: [20, 0],

            delay: anime.stagger(120, {
                start: 700
            }),

            duration: 600,

            easing: "easeOutCubic"
        });

    }


    /* =====================================================
       06. FARM CARD
    ===================================================== */

    const farmCard =
        document.querySelector(".farm-card");

    if (farmCard) {

        anime({
            targets: farmCard,

            opacity: [0, 1],

            scale: [0.92, 1],

            translateY: [35, 0],

            duration: 1200,

            delay: 250,

            easing: "easeOutExpo"
        });

    }


    /* =====================================================
       07. FARM CARD FLOAT
    ===================================================== */

    if (farmCard) {

        anime({
            targets: farmCard,

            translateY: [
                {
                    value: -8,
                    duration: 2200
                },
                {
                    value: 0,
                    duration: 2200
                }
            ],

            loop: true,

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       08. SUN PULSE
    ===================================================== */

    const sun =
        document.querySelector(".sun");

    if (sun) {

        anime({
            targets: sun,

            scale: [
                {
                    value: 1,
                    duration: 1800
                },
                {
                    value: 1.08,
                    duration: 1800
                }
            ],

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       09. CLOUD MOVEMENT
    ===================================================== */

    const cloudOne =
        document.querySelector(".cloud-one");

    const cloudTwo =
        document.querySelector(".cloud-two");


    if (cloudOne) {

        anime({
            targets: cloudOne,

            translateX: 35,

            duration: 9000,

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    if (cloudTwo) {

        anime({
            targets: cloudTwo,

            translateX: -25,

            duration: 7000,

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       10. CROPS — STAGGER
    ===================================================== */

    const crops =
        document.querySelectorAll(".crop-row span");

    if (crops.length) {

        anime({
            targets: crops,

            translateY: [
                {
                    value: 0,
                    duration: 1000
                },
                {
                    value: -5,
                    duration: 1000
                }
            ],

            delay: anime.stagger(120),

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       11. FLOATING AI INSIGHT
    ===================================================== */

    const insight =
        document.querySelector(".floating-insight");

    if (insight) {

        anime({
            targets: insight,

            opacity: [0, 1],

            translateX: [-30, 0],

            duration: 900,

            delay: 1000,

            easing: "easeOutExpo"
        });


        anime({
            targets: insight,

            translateY: [
                {
                    value: -7,
                    duration: 1800
                },
                {
                    value: 0,
                    duration: 1800
                }
            ],

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       12. WEATHER CARD
    ===================================================== */

    const weather =
        document.querySelector(".floating-weather");

    if (weather) {

        anime({
            targets: weather,

            opacity: [0, 1],

            translateX: [30, 0],

            duration: 900,

            delay: 1200,

            easing: "easeOutExpo"
        });


        anime({
            targets: weather,

            translateY: [
                {
                    value: -5,
                    duration: 2000
                },
                {
                    value: 0,
                    duration: 2000
                }
            ],

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       13. AI CORE
    ===================================================== */

    const aiCore =
        document.querySelector(".ai-core-inner");

    if (aiCore) {

        anime({
            targets: aiCore,

            scale: [
                {
                    value: 1,
                    duration: 1500
                },
                {
                    value: 1.06,
                    duration: 1500
                }
            ],

            loop: true,

            direction: "alternate",

            easing: "easeInOutSine"
        });

    }


    /* =====================================================
       14. AI ORBITS
    ===================================================== */

    const aiOrbits =
        document.querySelectorAll(".ai-orbit");

    if (aiOrbits.length) {

        aiOrbits.forEach((orbit, index) => {

            anime({
                targets: orbit,

                rotate: index % 2 === 0
                    ? 360
                    : -360,

                duration:
                    10000 + (index * 2500),

                loop: true,

                easing: "linear"
            });

        });

    }


    /* =====================================================
       15. FEATURE CARD HOVER
    ===================================================== */

    const featureCards =
        document.querySelectorAll(".feature-card");


    featureCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            anime({
                targets: card.querySelector(".feature-icon"),

                scale: 1.12,

                rotate: 5,

                duration: 350,

                easing: "easeOutBack"
            });

        });


        card.addEventListener("mouseleave", () => {

            anime({
                targets: card.querySelector(".feature-icon"),

                scale: 1,

                rotate: 0,

                duration: 350,

                easing: "easeOutCubic"
            });

        });

    });


    /* =====================================================
       16. SECTION LABELS
    ===================================================== */

    const labels =
        document.querySelectorAll(".section-label");


    labels.forEach((label, index) => {

        anime({
            targets: label,

            opacity: [0, 1],

            letterSpacing: [
                "0.28em",
                "0.18em"
            ],

            duration: 800,

            delay: 150 + (index * 80),

            easing: "easeOutCubic"
        });

    });


    /* =====================================================
       17. PAGE INITIALIZATION
    ===================================================== */

    console.log(
        "AgriAI Anime.js effects initialized."
    );

});