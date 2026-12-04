/* =========================================================
   AGRIAI — GSAP EFFECTS
   File: animations/gsap-effects.js

   Purpose:
   - Scroll-driven animations
   - Hero visual movement
   - Feature card entrance
   - Section transitions
   - AI technology section
   - Farm storytelling

   GSAP is kept completely separate from
   normal website JavaScript.
========================================================= */


document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. CHECK GSAP
    ===================================================== */

    if (typeof gsap === "undefined") {

        console.warn(
            "GSAP is not loaded."
        );

        return;
    }


    /* =====================================================
       02. REGISTER SCROLLTRIGGER
    ===================================================== */

    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);

    } else {

        console.warn(
            "GSAP ScrollTrigger is not loaded."
        );

    }


    /* =====================================================
       03. HERO VISUAL PARALLAX
    ===================================================== */

    const heroVisual =
        document.querySelector(".hero-visual");


    if (
        heroVisual &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.to(heroVisual, {

            y: 120,

            rotate: 2,

            scrollTrigger: {

                trigger: ".hero",

                start: "top top",

                end: "bottom top",

                scrub: 1.2

            }

        });

    }


    /* =====================================================
       04. FARM ORBITS
    ===================================================== */

    const orbitOne =
        document.querySelector(".orbit-one");

    const orbitTwo =
        document.querySelector(".orbit-two");


    if (orbitOne) {

        gsap.to(orbitOne, {

            rotation: 360,

            duration: 35,

            repeat: -1,

            ease: "none"

        });

    }


    if (orbitTwo) {

        gsap.to(orbitTwo, {

            rotation: -360,

            duration: 50,

            repeat: -1,

            ease: "none"

        });

    }


    /* =====================================================
       05. PLATFORM INTRO
    ===================================================== */

    const platformTitle =
        document.querySelector(".platform-intro h2");


    if (
        platformTitle &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(platformTitle, {

            y: 70,

            opacity: 0,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".platform-intro",

                start: "top 80%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       06. FEATURE CARDS
    ===================================================== */

    const featureCards =
        document.querySelectorAll(".feature-card");


    if (
        featureCards.length &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(featureCards, {

            y: 70,

            opacity: 0,

            scale: 0.96,

            duration: 0.8,

            stagger: 0.12,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".feature-grid",

                start: "top 78%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       07. HOW IT WORKS STEPS
    ===================================================== */

    const processSteps =
        document.querySelectorAll(".process-step");


    if (
        processSteps.length &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(processSteps, {

            y: 50,

            opacity: 0,

            duration: 0.8,

            stagger: 0.2,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".process",

                start: "top 78%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       08. PROCESS LINES
    ===================================================== */

    const processLines =
        document.querySelectorAll(".process-line");


    if (
        processLines.length &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(processLines, {

            scaleX: 0,

            transformOrigin: "left center",

            duration: 0.8,

            stagger: 0.3,

            ease: "power2.out",

            scrollTrigger: {

                trigger: ".process",

                start: "top 70%"

            }

        });

    }


    /* =====================================================
       09. TECHNOLOGY SECTION
    ===================================================== */

    const technologyContent =
        document.querySelector(".technology-content");


    if (
        technologyContent &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(technologyContent.children, {

            x: -60,

            opacity: 0,

            duration: 0.8,

            stagger: 0.12,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".technology-section",

                start: "top 75%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       10. AI CORE
    ===================================================== */

    const aiCore =
        document.querySelector(".ai-core");


    if (
        aiCore &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(aiCore, {

            scale: 0.5,

            rotation: -20,

            opacity: 0,

            duration: 1.2,

            ease: "back.out(1.7)",

            scrollTrigger: {

                trigger: ".technology-section",

                start: "top 75%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       11. TECHNOLOGY LIST
    ===================================================== */

    const technologyItems =
        document.querySelectorAll(
            ".technology-list div"
        );


    if (
        technologyItems.length &&
        typeof ScrollTrigger !== "undefined"
    ) {

        technologyItems.forEach((item) => {

            item.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(item, {

                        x: 8,

                        duration: 0.25,

                        ease: "power2.out"

                    });

                }
            );


            item.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(item, {

                        x: 0,

                        duration: 0.25,

                        ease: "power2.out"

                    });

                }
            );

        });

    }


    /* =====================================================
       12. CTA REVEAL
    ===================================================== */

    const ctaContent =
        document.querySelector(".cta-content");


    if (
        ctaContent &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(ctaContent, {

            y: 60,

            opacity: 0,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".cta-section",

                start: "top 80%",

                toggleActions:
                    "play none none reverse"

            }

        });

    }


    /* =====================================================
       13. CTA CIRCLE
    ===================================================== */

    const ctaSection =
        document.querySelector(".cta-section");


    if (
        ctaSection &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.to(ctaSection, {

            "--cta-glow": "1",

            scrollTrigger: {

                trigger: ctaSection,

                start: "top 80%",

                end: "bottom 30%",

                scrub: true

            }

        });

    }


    /* =====================================================
       14. MOUSE PARALLAX — FARM CARD
    ===================================================== */

    const farmCard =
        document.querySelector(".farm-card");


    if (farmCard) {

        heroVisual?.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateY =
                    ((x - centerX) / centerX) * 4;

                const rotateX =
                    ((centerY - y) / centerY) * 4;


                gsap.to(farmCard, {

                    rotateX,

                    rotateY,

                    duration: 0.5,

                    ease: "power2.out",

                    transformPerspective: 900

                });

            }
        );


        heroVisual?.addEventListener(
            "mouseleave",
            () => {

                gsap.to(farmCard, {

                    rotateX: 0,

                    rotateY: 0,

                    duration: 0.7,

                    ease: "power3.out"

                });

            }
        );

    }


    /* =====================================================
       15. SECTION LABEL LINE
    ===================================================== */

    const labels =
        document.querySelectorAll(".section-label");


    labels.forEach((label) => {

        const line =
            document.createElement("span");


        line.style.display =
            "inline-block";

        line.style.width =
            "0px";

        line.style.height =
            "1px";

        line.style.marginLeft =
            "8px";

        line.style.verticalAlign =
            "middle";

        line.style.background =
            "currentColor";


        label.appendChild(line);


        if (
            typeof ScrollTrigger !== "undefined"
        ) {

            gsap.to(line, {

                width: "28px",

                duration: 0.6,

                ease: "power2.out",

                scrollTrigger: {

                    trigger: label,

                    start: "top 90%",

                    toggleActions:
                        "play none none reverse"

                }

            });

        }

    });


    /* =====================================================
       16. REFRESH SCROLLTRIGGER
    ===================================================== */

    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        window.addEventListener(
            "load",
            () => {

                ScrollTrigger.refresh();

            }
        );

    }


    /* =====================================================
       17. INITIALIZATION
    ===================================================== */

    console.log(
        "AgriAI GSAP effects initialized."
    );

});