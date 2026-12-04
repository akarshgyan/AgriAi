/* =========================================================
   AGRIAI — DASHBOARD JAVASCRIPT
   File: frontend/js/dashboard.js

   Responsibilities:
   - Dashboard UI interactions
   - Mobile sidebar
   - Animations
   - Fetch data from Flask API
   - Display database values
========================================================= */


/* =========================================================
   01. API CONFIGURATION
========================================================= */

const API_BASE_URL = "http://127.0.0.1:5000/api";


/* =========================================================
   02. DOM ELEMENTS
========================================================= */

const sidebar =
    document.getElementById("sidebar");

const dashboardMenuBtn =
    document.getElementById("dashboardMenuBtn");

const farmSelectorBtn =
    document.getElementById("farmSelectorBtn");

const notificationBtn =
    document.getElementById("notificationBtn");


/* =========================================================
   03. MOBILE SIDEBAR
========================================================= */

if (dashboardMenuBtn && sidebar) {

    dashboardMenuBtn.addEventListener(
        "click",
        () => {

            sidebar.classList.toggle("open");

        }
    );

}


/* =========================================================
   04. CLOSE SIDEBAR
========================================================= */

const dashboardLinks =
    document.querySelectorAll(
        ".dashboard-nav-link"
    );


dashboardLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            if (
                window.innerWidth <= 750 &&
                sidebar
            ) {

                sidebar.classList.remove(
                    "open"
                );

            }

        }
    );

});


/* =========================================================
   05. CLOSE SIDEBAR OUTSIDE
========================================================= */

document.addEventListener(
    "click",
    (event) => {

        if (
            window.innerWidth > 750 ||
            !sidebar ||
            !sidebar.classList.contains("open")
        ) {
            return;
        }


        const clickedInside =
            sidebar.contains(event.target);

        const clickedMenu =
            dashboardMenuBtn &&
            dashboardMenuBtn.contains(event.target);


        if (
            !clickedInside &&
            !clickedMenu
        ) {

            sidebar.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================================
   06. FARM SELECTOR
========================================================= */

if (farmSelectorBtn) {

    farmSelectorBtn.addEventListener(
        "click",
        () => {

            console.log(
                "Farm selector clicked."
            );

        }
    );

}


/* =========================================================
   07. NOTIFICATIONS
========================================================= */

if (notificationBtn) {

    notificationBtn.addEventListener(
        "click",
        () => {

            console.log(
                "Notifications clicked."
            );

        }
    );

}


/* =========================================================
   08. NUMBER ANIMATION
========================================================= */

function animateNumber(
    element,
    target,
    duration = 1000,
    suffix = ""
) {

    if (!element) {
        return;
    }


    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const value =
            target * eased;


        element.textContent =
            value.toFixed(
                target % 1 === 0 ? 0 : 1
            ) + suffix;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        }

    }


    requestAnimationFrame(
        update
    );

}


/* =========================================================
   09. GET DASHBOARD ELEMENTS
========================================================= */

function getDashboardElements() {

    const metricCards =
        document.querySelectorAll(
            ".metric-card"
        );


    return {

        farmHealth:
            metricCards[0]
                ?.querySelector("h3"),

        soilMoisture:
            metricCards[1]
                ?.querySelector("h3"),

        expectedYield:
            metricCards[2]
                ?.querySelector("h3"),

        waterSaved:
            metricCards[3]
                ?.querySelector("h3"),

        farmName:
            document.querySelector(
                ".farm-info strong"
            ),

        farmArea:
            document.querySelector(
                ".farm-info small"
            )

    };

}


/* =========================================================
   10. LOAD DASHBOARD DATA
========================================================= */

async function loadDashboardData() {

    try {

        console.log(
            "Loading AgriAI dashboard data..."
        );


        const response =
            await fetch(
                `${API_BASE_URL}/dashboard`
            );


        if (!response.ok) {

            throw new Error(
                `API returned ${response.status}`
            );

        }


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.message ||
                "Unable to load dashboard."
            );

        }


        updateDashboard(
            data
        );


        console.log(
            "Dashboard data loaded:",
            data
        );


    } catch (error) {

        console.error(
            "Dashboard API error:",
            error
        );


        showDashboardError();

    }

}


/* =========================================================
   11. UPDATE DASHBOARD
========================================================= */

function updateDashboard(data) {

    const elements =
        getDashboardElements();


    const metrics =
        data.metrics;


    const farm =
        data.farm;


    /* -----------------------------------------------------
       Farm information
    ----------------------------------------------------- */

    if (elements.farmName) {

        elements.farmName.textContent =
            farm.name
                .replace(" Farm", "");

    }


    if (elements.farmArea) {

        elements.farmArea.textContent =
            `${farm.area_hectares} hectares`;

    }


    /* -----------------------------------------------------
       Farm health
    ----------------------------------------------------- */

    animateNumber(

        elements.farmHealth,

        metrics.farm_health,

        1000,

        "%"

    );


    /* -----------------------------------------------------
       Soil moisture
    ----------------------------------------------------- */

    animateNumber(

        elements.soilMoisture,

        metrics.soil_moisture,

        1100,

        "%"

    );


    /* -----------------------------------------------------
       Expected yield
    ----------------------------------------------------- */

    animateNumber(

        elements.expectedYield,

        metrics.expected_yield,

        1200,

        " t"

    );


    /* -----------------------------------------------------
       Water saved
    ----------------------------------------------------- */

    animateNumber(

        elements.waterSaved,

        metrics.water_saved,

        900,

        "%"

    );


    /* -----------------------------------------------------
       Progress bars
    ----------------------------------------------------- */

    updateProgressBars(
        metrics
    );

}


/* =========================================================
   12. UPDATE PROGRESS BARS
========================================================= */

function updateProgressBars(metrics) {

    const healthBar =
        document.querySelector(
            ".health-progress"
        );

    const moistureBar =
        document.querySelector(
            ".moisture-progress"
        );


    if (healthBar) {

        healthBar.style.width =
            "0%";


        setTimeout(
            () => {

                healthBar.style.width =
                    `${metrics.farm_health}%`;

            },
            300
        );

    }


    if (moistureBar) {

        moistureBar.style.width =
            "0%";


        setTimeout(
            () => {

                moistureBar.style.width =
                    `${metrics.soil_moisture}%`;

            },
            450
        );

    }

}


/* =========================================================
   13. API ERROR STATE
========================================================= */

function showDashboardError() {

    const banner =
        document.querySelector(
            ".ai-banner-content p"
        );


    if (banner) {

        banner.textContent =
            "Unable to connect to the AgriAI server. Please make sure the backend is running.";

    }


    const bannerTitle =
        document.querySelector(
            ".ai-banner-content h2"
        );


    if (bannerTitle) {

        bannerTitle.textContent =
            "Connection unavailable";

    }

}


/* =========================================================
   14. CHART ANIMATION
========================================================= */

function animateChart() {

    const chartLine =
        document.querySelector(
            ".chart-line"
        );


    if (!chartLine) {
        return;
    }


    const length =
        chartLine.getTotalLength();


    chartLine.style.strokeDasharray =
        length;

    chartLine.style.strokeDashoffset =
        length;

    chartLine.style.transition =
        "stroke-dashoffset 1.8s ease";


    setTimeout(
        () => {

            chartLine.style.strokeDashoffset =
                "0";

        },
        500
    );

}


/* =========================================================
   15. MINI BAR ANIMATION
========================================================= */

function animateMiniBars() {

    const bars =
        document.querySelectorAll(
            ".mini-bars span"
        );


    bars.forEach(
        (bar, index) => {

            const originalHeight =
                bar.style.height;


            bar.style.height =
                "0%";


            setTimeout(
                () => {

                    bar.style.height =
                        originalHeight;

                },
                300 + index * 100
            );

        }
    );

}


/* =========================================================
   16. CARD INTERACTIONS
========================================================= */

const cards =
    document.querySelectorAll(
        ".dashboard-card"
    );


cards.forEach(
    (card) => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.style.transform =
                    "translateY(-2px)";

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "translateY(0)";

            }
        );

    }
);


/* =========================================================
   17. ALERT INTERACTION
========================================================= */

const alerts =
    document.querySelectorAll(
        ".farm-alert"
    );


alerts.forEach(
    (alert) => {

        alert.style.cursor =
            "pointer";


        alert.addEventListener(
            "click",
            () => {

                const title =
                    alert.querySelector(
                        "strong"
                    );


                if (title) {

                    console.log(
                        "Selected alert:",
                        title.textContent
                    );

                }

            }
        );

    }
);


/* =========================================================
   18. RESPONSIVE SIDEBAR
========================================================= */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 750 &&
            sidebar
        ) {

            sidebar.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================================
   19. INITIALIZE DASHBOARD
========================================================= */

window.addEventListener(
    "load",
    async () => {

        document.body.classList.add(
            "dashboard-loaded"
        );


        /*
         * Load REAL data from Flask.
         */

        await loadDashboardData();


        /*
         * Run visual animations.
         */

        animateChart();

        animateMiniBars();


        console.log(
            "AgriAI dashboard initialized."
        );

    }
);