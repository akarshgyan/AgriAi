/* =========================================================
   AGRIAI — CROP RECOMMENDATION
   File: frontend/js/crop-recommendation.js

   Responsibilities:
   - Read farmer input
   - Validate input
   - Call Flask ML API
   - Display loading state
   - Display AI recommendation
   - Display confidence
   - Reset analysis
========================================================= */


/* =========================================================
   01. API CONFIGURATION
========================================================= */

const API_BASE_URL =
    "http://127.0.0.1:5000";


const CROP_RECOMMENDATION_API =
    `${API_BASE_URL}/api/recommend/crop`;


/* =========================================================
   02. DOM ELEMENTS
========================================================= */

const analyzeBtn =
    document.getElementById(
        "analyzeBtn"
    );


const newAnalysisBtn =
    document.getElementById(
        "newAnalysisBtn"
    );


const formError =
    document.getElementById(
        "formError"
    );


const resultEmpty =
    document.getElementById(
        "resultEmpty"
    );


const resultLoading =
    document.getElementById(
        "resultLoading"
    );


const resultSuccess =
    document.getElementById(
        "resultSuccess"
    );


const recommendedCrop =
    document.getElementById(
        "recommendedCrop"
    );


const confidenceValue =
    document.getElementById(
        "confidenceValue"
    );


const confidenceFill =
    document.getElementById(
        "confidenceFill"
    );


const recommendationText =
    document.getElementById(
        "recommendationText"
    );


const sidebar =
    document.getElementById(
        "sidebar"
    );


const mobileMenuBtn =
    document.getElementById(
        "mobileMenuBtn"
    );


/* =========================================================
   03. INPUT ELEMENTS
========================================================= */

const nitrogenInput =
    document.getElementById(
        "nitrogen"
    );


const phosphorusInput =
    document.getElementById(
        "phosphorus"
    );


const potassiumInput =
    document.getElementById(
        "potassium"
    );


const phInput =
    document.getElementById(
        "ph"
    );


const temperatureInput =
    document.getElementById(
        "temperature"
    );


const humidityInput =
    document.getElementById(
        "humidity"
    );


const rainfallInput =
    document.getElementById(
        "rainfall"
    );


/* =========================================================
   04. GET FORM DATA
========================================================= */

function getFormData() {

    return {

        nitrogen:
            nitrogenInput.value.trim(),

        phosphorus:
            phosphorusInput.value.trim(),

        potassium:
            potassiumInput.value.trim(),

        ph:
            phInput.value.trim(),

        temperature:
            temperatureInput.value.trim(),

        humidity:
            humidityInput.value.trim(),

        rainfall:
            rainfallInput.value.trim()

    };

}


/* =========================================================
   05. VALIDATE INPUT
========================================================= */

function validateInput(data) {

    const requiredFields = [

        {
            name: "Nitrogen",
            value: data.nitrogen
        },

        {
            name: "Phosphorus",
            value: data.phosphorus
        },

        {
            name: "Potassium",
            value: data.potassium
        },

        {
            name: "Soil pH",
            value: data.ph
        },

        {
            name: "Temperature",
            value: data.temperature
        },

        {
            name: "Humidity",
            value: data.humidity
        },

        {
            name: "Rainfall",
            value: data.rainfall
        }

    ];


    /* -----------------------------------------------------
       Check empty fields
    ----------------------------------------------------- */

    for (
        const field
        of requiredFields
    ) {

        if (
            field.value === ""
        ) {

            return `Please enter ${field.name}.`;

        }

    }


    /* -----------------------------------------------------
       Check numeric values
    ----------------------------------------------------- */

    for (
        const field
        of requiredFields
    ) {

        if (
            !Number.isFinite(
                Number(field.value)
            )
        ) {

            return `${field.name} must be a valid number.`;

        }

    }


    /* -----------------------------------------------------
       Convert values
    ----------------------------------------------------- */

    const nitrogen =
        Number(data.nitrogen);


    const phosphorus =
        Number(data.phosphorus);


    const potassium =
        Number(data.potassium);


    const ph =
        Number(data.ph);


    const temperature =
        Number(data.temperature);


    const humidity =
        Number(data.humidity);


    const rainfall =
        Number(data.rainfall);


    /* -----------------------------------------------------
       Basic range validation
    ----------------------------------------------------- */

    if (nitrogen < 0) {

        return "Nitrogen cannot be negative.";

    }


    if (phosphorus < 0) {

        return "Phosphorus cannot be negative.";

    }


    if (potassium < 0) {

        return "Potassium cannot be negative.";

    }


    if (
        ph < 0 ||
        ph > 14
    ) {

        return "Soil pH must be between 0 and 14.";

    }


    if (humidity < 0 || humidity > 100) {

        return "Humidity must be between 0 and 100%.";

    }


    if (rainfall < 0) {

        return "Rainfall cannot be negative.";

    }


    return null;

}


/* =========================================================
   06. SHOW ERROR
========================================================= */

function showError(message) {

    if (!formError) {
        return;
    }


    formError.textContent =
        message;


    formError.style.opacity =
        "1";


    formError.style.transform =
        "translateY(0)";

}


/* =========================================================
   07. CLEAR ERROR
========================================================= */

function clearError() {

    if (!formError) {
        return;
    }


    formError.textContent =
        "";


    formError.style.opacity =
        "0";

}


/* =========================================================
   08. SHOW EMPTY RESULT
========================================================= */

function showEmptyResult() {

    if (resultEmpty) {

        resultEmpty.style.display =
            "flex";

    }


    if (resultLoading) {

        resultLoading.style.display =
            "none";

    }


    if (resultSuccess) {

        resultSuccess.style.display =
            "none";

    }

}


/* =========================================================
   09. SHOW LOADING
========================================================= */

function showLoading() {

    if (resultEmpty) {

        resultEmpty.style.display =
            "none";

    }


    if (resultLoading) {

        resultLoading.style.display =
            "flex";

    }


    if (resultSuccess) {

        resultSuccess.style.display =
            "none";

    }


    if (analyzeBtn) {

        analyzeBtn.disabled =
            true;


        analyzeBtn.style.opacity =
            "0.7";

        analyzeBtn.style.cursor =
            "wait";

    }

}


/* =========================================================
   10. SHOW RESULT
========================================================= */

function showResult(
    crop,
    confidence
) {

    if (resultEmpty) {

        resultEmpty.style.display =
            "none";

    }


    if (resultLoading) {

        resultLoading.style.display =
            "none";

    }


    if (resultSuccess) {

        resultSuccess.style.display =
            "flex";

    }


    if (analyzeBtn) {

        analyzeBtn.disabled =
            false;

        analyzeBtn.style.opacity =
            "1";

        analyzeBtn.style.cursor =
            "pointer";

    }


    /* -----------------------------------------------------
       Crop name
    ----------------------------------------------------- */

    if (recommendedCrop) {

        recommendedCrop.textContent =
            formatCropName(
                crop
            );

    }


    /* -----------------------------------------------------
       Confidence
    ----------------------------------------------------- */

    const safeConfidence =
        Math.max(
            0,
            Math.min(
                100,
                Number(confidence) || 0
            )
        );


    if (confidenceValue) {

        confidenceValue.textContent =
            "0%";

    }


    if (confidenceFill) {

        confidenceFill.style.width =
            "0%";

    }


    /* -----------------------------------------------------
       Explanation
    ----------------------------------------------------- */

    if (recommendationText) {

        recommendationText.textContent =
            buildRecommendationText(
                crop,
                safeConfidence
            );

    }


    /* -----------------------------------------------------
       Animate confidence
    ----------------------------------------------------- */

    setTimeout(
        () => {

            if (confidenceFill) {

                confidenceFill.style.width =
                    `${safeConfidence}%`;

            }


            animateConfidence(
                safeConfidence
            );

        },
        250
    );

}


/* =========================================================
   11. ANIMATE CONFIDENCE
========================================================= */

function animateConfidence(
    target
) {

    if (!confidenceValue) {
        return;
    }


    const duration =
        1000;


    const startTime =
        performance.now();


    function update(
        currentTime
    ) {

        const elapsed =
            currentTime -
            startTime;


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


        confidenceValue.textContent =
            `${value.toFixed(1)}%`;


        if (
            progress < 1
        ) {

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
   12. FORMAT CROP NAME
========================================================= */

function formatCropName(
    crop
) {

    if (!crop) {

        return "Unknown";

    }


    return String(crop)

        .trim()

        .replace(
            /\s+/g,
            " "
        )

        .replace(
            /\b\w/g,
            character =>
                character.toUpperCase()
        );

}


/* =========================================================
   13. BUILD RECOMMENDATION TEXT
========================================================= */

function buildRecommendationText(
    crop,
    confidence
) {

    const cropName =
        formatCropName(
            crop
        );


    if (
        confidence >= 90
    ) {

        return (
            `${cropName} shows a very strong `
            + `match with the soil and environmental `
            + `conditions you provided. The model has `
            + `high confidence in this recommendation.`
        );

    }


    if (
        confidence >= 75
    ) {

        return (
            `${cropName} shows a strong suitability `
            + `match for the conditions provided. `
            + `Consider this crop alongside local `
            + `agronomic advice before planting.`
        );

    }


    if (
        confidence >= 50
    ) {

        return (
            `${cropName} is the model's leading `
            + `recommendation based on the available `
            + `field conditions, but the confidence `
            + `is moderate.`
        );

    }


    return (
        `${cropName} is the model's top prediction, `
        + `but confidence is relatively low. `
        + `Consider collecting more accurate soil `
        + `and weather measurements.`
    );

}


/* =========================================================
   14. CALL FLASK API
========================================================= */

async function requestRecommendation(
    data
) {

    const response =
        await fetch(
            CROP_RECOMMENDATION_API,
            {

                method:
                    "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify({

                        nitrogen:
                            Number(
                                data.nitrogen
                            ),

                        phosphorus:
                            Number(
                                data.phosphorus
                            ),

                        potassium:
                            Number(
                                data.potassium
                            ),

                        ph:
                            Number(
                                data.ph
                            ),

                        temperature:
                            Number(
                                data.temperature
                            ),

                        humidity:
                            Number(
                                data.humidity
                            ),

                        rainfall:
                            Number(
                                data.rainfall
                            )

                    })

            }
        );


    let result;


    try {

        result =
            await response.json();

    } catch {

        throw new Error(
            "The server returned an invalid response."
        );

    }


    if (!response.ok) {

        throw new Error(

            result.message ||
            "Crop recommendation failed."

        );

    }


    if (
        !result.success
    ) {

        throw new Error(

            result.message ||
            "Unable to generate recommendation."

        );

    }


    return result;

}


/* =========================================================
   15. ANALYZE FIELD
========================================================= */

async function analyzeField() {

    clearError();


    const data =
        getFormData();


    /* -----------------------------------------------------
       Validate
    ----------------------------------------------------- */

    const validationError =
        validateInput(
            data
        );


    if (
        validationError
    ) {

        showError(
            validationError
        );

        return;

    }


    /* -----------------------------------------------------
       Loading
    ----------------------------------------------------- */

    showLoading();


    try {

        /*
         * Small delay makes the AI analysis state
         * visible instead of instantly switching
         * between screens on fast local machines.
         */

        await wait(
            700
        );


        const result =
            await requestRecommendation(
                data
            );


        const recommendation =
            result.recommendation;


        if (
            !recommendation
        ) {

            throw new Error(
                "The AI response did not contain a recommendation."
            );

        }


        showResult(

            recommendation.crop,

            recommendation.confidence

        );


    } catch (error) {

        console.error(
            "Recommendation error:",
            error
        );


        showEmptyResult();


        if (analyzeBtn) {

            analyzeBtn.disabled =
                false;

            analyzeBtn.style.opacity =
                "1";

            analyzeBtn.style.cursor =
                "pointer";

        }


        showError(
            error.message ||
            "Unable to connect to the AI service."
        );

    }

}


/* =========================================================
   16. RESET FORM
========================================================= */

function resetAnalysis() {

    clearError();


    const inputs = [

        nitrogenInput,

        phosphorusInput,

        potassiumInput,

        phInput,

        temperatureInput,

        humidityInput,

        rainfallInput

    ];


    inputs.forEach(
        input => {

            if (input) {

                input.value =
                    "";

            }

        }
    );


    if (confidenceValue) {

        confidenceValue.textContent =
            "0%";

    }


    if (confidenceFill) {

        confidenceFill.style.width =
            "0%";

    }


    showEmptyResult();


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    if (nitrogenInput) {

        setTimeout(
            () => {

                nitrogenInput.focus();

            },
            300
        );

    }

}


/* =========================================================
   17. WAIT HELPER
========================================================= */

function wait(
    milliseconds
) {

    return new Promise(
        resolve => {

            setTimeout(
                resolve,
                milliseconds
            );

        }
    );

}


/* =========================================================
   18. MOBILE SIDEBAR
========================================================= */

if (
    mobileMenuBtn &&
    sidebar
) {

    mobileMenuBtn.addEventListener(
        "click",
        () => {

            sidebar.classList.toggle(
                "open"
            );

        }
    );

}


/* =========================================================
   19. CLOSE MOBILE SIDEBAR
========================================================= */

document.addEventListener(
    "click",
    event => {

        if (
            window.innerWidth > 750
        ) {

            return;

        }


        if (
            !sidebar ||
            !sidebar.classList.contains(
                "open"
            )
        ) {

            return;

        }


        const clickedSidebar =
            sidebar.contains(
                event.target
            );


        const clickedMenu =
            mobileMenuBtn &&
            mobileMenuBtn.contains(
                event.target
            );


        if (
            !clickedSidebar &&
            !clickedMenu
        ) {

            sidebar.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================================
   20. CLOSE SIDEBAR AFTER NAVIGATION
========================================================= */

const navigationLinks =
    document.querySelectorAll(
        ".dashboard-nav-link"
    );


navigationLinks.forEach(
    link => {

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

    }
);


/* =========================================================
   21. ANALYZE BUTTON EVENT
========================================================= */

if (analyzeBtn) {

    analyzeBtn.addEventListener(
        "click",
        analyzeField
    );

}


/* =========================================================
   22. NEW ANALYSIS EVENT
========================================================= */

if (newAnalysisBtn) {

    newAnalysisBtn.addEventListener(
        "click",
        resetAnalysis
    );

}


/* =========================================================
   23. ENTER KEY SUPPORT
========================================================= */

const allInputs =
    document.querySelectorAll(
        ".input-wrapper input"
    );


allInputs.forEach(
    input => {

        input.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter"
                ) {

                    event.preventDefault();

                    analyzeField();

                }

            }
        );

    }
);


/* =========================================================
   24. INPUT ERROR CLEANUP
========================================================= */

allInputs.forEach(
    input => {

        input.addEventListener(
            "input",
            () => {

                if (
                    formError &&
                    formError.textContent
                ) {

                    clearError();

                }

            }
        );

    }
);


/* =========================================================
   25. INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        showEmptyResult();


        console.log(
            "AgriAI Crop Recommendation initialized."
        );

        console.log(
            "API:",
            CROP_RECOMMENDATION_API
        );

    }
);