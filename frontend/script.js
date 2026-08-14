/* =========================================================
   MEDVISION AI
   Frontend Application Logic
========================================================= */


/* =========================================================
   1. CONFIGURATION
========================================================= */

// LOCAL DEVELOPMENT
// Change this to your deployed backend URL before deployment.
//
// Example:
// const API_URL = "https://your-backend.up.railway.app";

const API_URL = "http://127.0.0.1:8000";


/* =========================================================
   2. DOM ELEMENTS
========================================================= */

const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const dropArea = document.getElementById("dropArea");

const previewImage = document.getElementById("previewImage");
const fileInfo = document.getElementById("fileInfo");

const analyzeBtn = document.getElementById("analyzeBtn");

const predictionContainer =
    document.getElementById("predictionContainer");

const status =
    document.getElementById("status");

const count =
    document.getElementById("count");

const time =
    document.getElementById("time");

const themeToggle =
    document.getElementById("themeToggle");


/* =========================================================
   3. APPLICATION STATE
========================================================= */

let selectedFile = null;
let currentObjectURL = null;


/* =========================================================
   4. INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();

    initializeUpload();

    initializeHistory();

    initializeDefaultState();

});


/* =========================================================
   5. DEFAULT STATE
========================================================= */

function initializeDefaultState() {

    if (status) {
        status.textContent = "Waiting...";
    }

    if (count) {
        count.textContent = "0";
    }

    if (time) {
        time.textContent = "--";
    }

    if (analyzeBtn) {
        analyzeBtn.disabled = true;
    }

}


/* =========================================================
   6. THEME SYSTEM
========================================================= */

function initializeTheme() {

    if (!themeToggle) {
        return;
    }

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀";

    } else {

        document.body.classList.remove("dark");

        themeToggle.textContent = "🌙";

    }


    themeToggle.addEventListener("click", toggleTheme);

}


function toggleTheme() {

    const isDark =
        document.body.classList.toggle("dark");

    themeToggle.textContent =
        isDark ? "☀" : "🌙";

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

}


/* =========================================================
   7. UPLOAD INITIALIZATION
========================================================= */


function initializeUpload() {

    if (!fileInput || !browseBtn || !dropArea) {
        return;
    }


    /* Browse button */

    browseBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        fileInput.click();

    });


    /* Clicking upload area */

    dropArea.addEventListener("click", () => {

        fileInput.click();

    });


    /* File input */

    fileInput.addEventListener(
        "change",
        handleFileSelection
    );


    /* Drag over */

    dropArea.addEventListener(
        "dragover",
        handleDragOver
    );


    /* Drag leave */

    dropArea.addEventListener(
        "dragleave",
        handleDragLeave
    );


    /* Drop */

    dropArea.addEventListener(
        "drop",
        handleDrop
    );


    /* Keyboard accessibility */

    dropArea.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            fileInput.click();

        }

    });

}


/* =========================================================
   8. FILE SELECTION
========================================================= */

function handleFileSelection(event) {

    const file =
        event.target.files?.[0];

    if (!file) {
        return;
    }

    processFile(file);

}


/* =========================================================
   9. DRAG & DROP
========================================================= */

function handleDragOver(event) {

    event.preventDefault();

    dropArea.classList.add("drag");

}


function handleDragLeave() {

    dropArea.classList.remove("drag");

}


function handleDrop(event) {

    event.preventDefault();

    dropArea.classList.remove("drag");

    const files =
        event.dataTransfer.files;

    if (!files || files.length === 0) {
        return;
    }

    processFile(files[0]);

}


/* =========================================================
   10. FILE VALIDATION
========================================================= */

function validateFile(file) {

    const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png"
    ];

    const maxSize =
        10 * 1024 * 1024; // 10 MB


    if (!allowedTypes.includes(file.type)) {

        showToast(
            "Please upload a PNG or JPG image.",
            "error"
        );

        return false;

    }


    if (file.size > maxSize) {

        showToast(
            "Image size must be less than 10 MB.",
            "error"
        );

        return false;

    }


    return true;

}


/* =========================================================
   11. PROCESS FILE
========================================================= */

function processFile(file) {

    if (!validateFile(file)) {

        resetFileInput();

        return;

    }


    selectedFile = file;


    /* Release previous object URL */

    if (currentObjectURL) {

        URL.revokeObjectURL(
            currentObjectURL
        );

    }


    currentObjectURL =
        URL.createObjectURL(file);


    /* Preview */

    previewImage.src =
        currentObjectURL;

    previewImage.style.display =
        "block";


    /* File information */

    const sizeKB =
        file.size / 1024;

    const sizeMB =
        file.size / (1024 * 1024);


    const formattedSize =
        sizeMB >= 1
            ? `${sizeMB.toFixed(2)} MB`
            : `${sizeKB.toFixed(1)} KB`;


    fileInfo.innerHTML = `
        <strong>${escapeHTML(file.name)}</strong>
        <br>
        ${formattedSize}
    `;


    /* Enable analyze */

    analyzeBtn.disabled = false;


    /* Reset previous result */

    resetResults();


    showToast(
        "Chest X-ray loaded successfully.",
        "success"
    );

}


/* =========================================================
   12. RESET FILE INPUT
========================================================= */

function resetFileInput() {

    fileInput.value = "";

}


/* =========================================================
   13. RESET RESULTS
========================================================= */

function resetResults() {

    if (status) {

        status.textContent =
            "Ready to analyze";

        status.className = "";

    }


    if (count) {

        count.textContent =
            "0";

    }


    if (time) {

        time.textContent =
            "--";

    }


    if (predictionContainer) {

        predictionContainer.innerHTML = `
            <p>
                Upload an X-ray and click
                <strong>Analyze Chest X-ray</strong>
                to begin.
            </p>
        `;

    }

}


/* =========================================================
   14. ANALYZE BUTTON
========================================================= */

if (analyzeBtn) {

    analyzeBtn.addEventListener(
        "click",
        analyzeImage
    );

}


/* =========================================================
   15. MAIN ANALYSIS FUNCTION
========================================================= */

async function analyzeImage() {

    if (!selectedFile) {

        showToast(
            "Please upload a chest X-ray first.",
            "error"
        );

        return;

    }


    /* Prevent duplicate requests */

    analyzeBtn.disabled = true;


    /* Loading state */

    showLoading();


    const formData =
        new FormData();

    formData.append(
        "file",
        selectedFile
    );


    const startTime =
        performance.now();


    try {

        const response =
            await fetch(
                `${API_URL}/predict`,
                {
                    method: "POST",
                    body: formData
                }
            );


        const endTime =
            performance.now();


        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );

        }


        const result =
            await response.json();


        /* Handle backend errors */

        if (result.error) {

            throw new Error(
                result.error
            );

        }


        renderPrediction(
            result,
            endTime - startTime
        );


        saveHistory(
            result
        );


        showToast(
            "Analysis completed successfully.",
            "success"
        );


    } catch (error) {

        console.error(
            "Prediction error:",
            error
        );


        showError(
            error
        );


        showToast(
            "Unable to analyze the image.",
            "error"
        );


    } finally {

        analyzeBtn.disabled = false;

    }

}


/* =========================================================
   16. LOADING STATE
========================================================= */

function showLoading() {

    predictionContainer.innerHTML = `

        <div class="loading">

            <div class="loader"></div>

            <h2>
                Analyzing Chest X-ray
            </h2>

            <p>
                DenseNet121 is detecting
                thoracic abnormalities...
            </p>

        </div>

    `;


    status.textContent =
        "Analyzing...";

    status.className =
        "status-warning";


    count.textContent =
        "—";


    time.textContent =
        "Running...";

}


/* =========================================================
   17. ERROR STATE
========================================================= */

function showError(error) {

    predictionContainer.innerHTML = `

        <div class="ai-summary">

            <div class="ai-summary-title">

                ⚠ Analysis Failed

            </div>

            <p>
                ${escapeHTML(
                    error.message ||
                    "An unexpected error occurred."
                )}
            </p>

        </div>

    `;


    status.textContent =
        "Error";

    status.className =
        "status-danger";


    count.textContent =
        "—";


    time.textContent =
        "—";

}


/* =========================================================
   18. RENDER PREDICTION
========================================================= */

function renderPrediction(result, clientTime) {

    predictionContainer.innerHTML = "";

    const diseases = Array.isArray(result.predictions)
        ? result.predictions
        : [];

    // Sort highest confidence first
    diseases.sort(
        (a, b) =>
            Number(b.confidence || 0) -
            Number(a.confidence || 0)
    );


    // =====================================================
    // DETECTED DISEASES
    // =====================================================

    const detectedDiseases = diseases.filter(
        disease => disease.detected === true
    );


    // =====================================================
    // STATUS
    // =====================================================

    if (detectedDiseases.length > 0) {

        status.textContent = "🔴 Abnormal";
        status.className = "status-danger";

    } else {

        status.textContent = "🟢 No Finding";
        status.className = "status-normal";

    }


    // =====================================================
    // COUNT
    // =====================================================

    count.textContent =
        detectedDiseases.length;


    // =====================================================
    // INFERENCE TIME
    // =====================================================

    const backendTime =
        result?.performance?.["Inference Time in ms"];

    if (
        backendTime !== undefined &&
        backendTime !== null
    ) {

        time.textContent =
            `${Number(backendTime).toFixed(1)} ms`;

    } else {

        time.textContent =
            `${clientTime.toFixed(1)} ms`;

    }


    // =====================================================
    // MODEL INFORMATION
    // =====================================================

    updateModelInformation(result);


    // =====================================================
    // NO DETECTIONS
    // =====================================================

    if (detectedDiseases.length === 0) {

        predictionContainer.innerHTML = `

            <div class="ai-summary">

                <div class="ai-summary-title">
                    🟢 No Finding
                </div>

                <p>
                    The model did not identify any
                    abnormality above the configured
                    detection threshold.
                </p>

                <p style="margin-top:12px;">
                    This system is intended for
                    research and educational purposes
                    and is not a medical diagnostic tool.
                </p>

            </div>

        `;

        return;
    }


    // =====================================================
    // DISEASE CARDS
    // =====================================================

    detectedDiseases.forEach(
        (disease, index) => {

            const confidence = Math.max(
                0,
                Math.min(
                    100,
                    Number(disease.confidence || 0)
                )
            );


            const label =
                getConfidenceLabel(confidence);


            const card =
                document.createElement("div");


            card.className =
                "disease-card";


            card.style.animationDelay =
                `${index * 70}ms`;


            card.innerHTML = `

                <div class="disease-header">

                    <h3>
                        ${escapeHTML(
                            disease.disease ||
                            "Unknown"
                        )}
                    </h3>

                    <span>
                        ${confidence.toFixed(2)}%
                    </span>

                </div>


                <div class="progress">

                    <div
                        class="progress-fill"
                        data-width="${confidence}"
                    ></div>

                </div>


                <div
                    class="
                        confidence-label
                        ${label.className}
                    "
                >
                    ${label.text}
                </div>

            `;


            predictionContainer.appendChild(card);


            // Animate progress bar
            requestAnimationFrame(() => {

                const progress =
                    card.querySelector(
                        ".progress-fill"
                    );

                if (progress) {

                    progress.style.width =
                        `${confidence}%`;

                }

            });

        }
    );


    // =====================================================
    // AI SUMMARY
    // =====================================================

    addAISummary(
        detectedDiseases
    );

}

function updateModelInformation(result) {

    const model = result?.model;

    if (!model) {
        return;
    }


    // If we later add IDs to the HTML,
    // these will automatically populate them.

    const modelName =
        document.getElementById("modelName");

    const modelDataset =
        document.getElementById("modelDataset");

    const modelAUC =
        document.getElementById("modelAUC");

    const modelImageSize =
        document.getElementById("modelImageSize");


    if (modelName) {

        modelName.textContent =
            model.name || "DenseNet121";

    }


    if (modelDataset) {

        modelDataset.textContent =
            model.dataset || "NIH Dataset";

    }


    if (modelAUC) {

        modelAUC.textContent =
            model.roc_auc !== undefined
                ? Number(model.roc_auc).toFixed(3)
                : "—";

    }


    if (modelImageSize) {

        modelImageSize.textContent =
            model["Image size"] || "224×224";

    }

}

/* =========================================================
   19. CONFIDENCE LABEL
========================================================= */

function getConfidenceLabel(
    confidence
) {

    if (confidence >= 90) {

        return {
            text: "Very High Confidence",
            className: "confidence-very-high"
        };

    }


    if (confidence >= 70) {

        return {
            text: "High Confidence",
            className: "confidence-high"
        };

    }


    if (confidence >= 50) {

        return {
            text: "Moderate Confidence",
            className: "confidence-moderate"
        };

    }


    return {
        text: "Low Confidence",
        className: "confidence-low"
    };

}


/* =========================================================
   20. AI SUMMARY
========================================================= */

function addAISummary(
    diseases
) {

    const significant =
        diseases
            .filter(
                disease =>
                    Number(
                        disease.confidence || 0
                    ) >= 50
            )
            .slice(0, 3);


    const summary =
        document.createElement(
            "div"
        );


    summary.className =
        "ai-summary";


    if (significant.length === 0) {

        summary.innerHTML = `

            <div class="ai-summary-title">
                🧠 AI Summary
            </div>

            <p>
                No findings exceeded the
                configured confidence threshold.
            </p>

            <p>
                This output is intended for
                research and educational purposes
                and should not be considered a
                medical diagnosis.
            </p>

        `;

    } else {

        const findings =
            significant
                .map(
                    disease => `
                        <li>
                            <strong>
                                ${escapeHTML(
                                    disease.disease
                                )}
                            </strong>
                            —
                            ${Number(
                                disease.confidence
                            ).toFixed(1)}%
                        </li>
                    `
                )
                .join("");


        summary.innerHTML = `

            <div class="ai-summary-title">
                🧠 AI Summary
            </div>

            <p>
                The model identified the
                following findings with the
                highest confidence:
            </p>

            <ul>
                ${findings}
            </ul>

            <p style="margin-top:12px;">
                Clinical confirmation by a
                qualified healthcare professional
                is recommended.
            </p>

        `;

    }


    predictionContainer.appendChild(
        summary
    );

}


/* =========================================================
   21. HISTORY
========================================================= */

function saveHistory(result) {

    try {

        const history =
            JSON.parse(
                localStorage.getItem(
                    "history"
                ) || "[]"
            );


        const entry = {

            id:
                Date.now(),

            filename:
                selectedFile
                    ? selectedFile.name
                    : "Chest X-ray",

            timestamp:
                new Date().toLocaleString(),

            result:
                result

        };


        history.unshift(
            entry
        );


        localStorage.setItem(
            "history",
            JSON.stringify(
                history.slice(0, 10)
            )
        );


        renderHistory();


    } catch (error) {

        console.warn(
            "Could not save history:",
            error
        );

    }

}


/* =========================================================
   22. INITIALIZE HISTORY
========================================================= */

function initializeHistory() {

    renderHistory();

}


/* =========================================================
   23. RENDER HISTORY
========================================================= */

function renderHistory() {

    const historyContainer =
        document.querySelector(
            ".history-list"
        );


    if (!historyContainer) {

        return;

    }


    try {

        const history =
            JSON.parse(
                localStorage.getItem(
                    "history"
                ) || "[]"
            );


        if (history.length === 0) {

            historyContainer.innerHTML = `

                <p style="
                    color:var(--text-muted);
                    font-size:.78rem;
                    text-align:center;
                    padding:20px;
                ">
                    No previous analyses.
                </p>

            `;

            return;

        }


        historyContainer.innerHTML =
            history
                .map(
                    item => {

                        const result =
                            item.result || {};


                        const predictions =
                            Array.isArray(
                                result.predictions
                            )
                                ? result.predictions
                                : [];


                        const top =
                            predictions[0];


                        const confidence =
                            top
                                ? Number(
                                    top.confidence || 0
                                )
                                : 0;


                        return `

                            <div
                                class="history-item"
                                data-history-id="${item.id}"
                            >

                                <div>

                                    <div class="history-name">
                                        ${escapeHTML(
                                            item.filename
                                        )}
                                    </div>

                                    <div
                                        class="history-time"
                                    >
                                        ${escapeHTML(
                                            item.timestamp
                                        )}
                                    </div>

                                </div>

                                <strong
                                    style="
                                        color:var(--primary);
                                        font-size:.78rem;
                                    "
                                >
                                    ${confidence
                                        ? confidence.toFixed(1) + "%"
                                        : "—"}
                                </strong>

                            </div>

                        `;

                    }
                )
                .join("");


    } catch (error) {

        console.warn(
            "Could not render history:",
            error
        );

    }

}


/* =========================================================
   24. TOAST SYSTEM
========================================================= */

function showToast(
    message,
    type = "info"
) {

    let container =
        document.querySelector(
            ".toast-container"
        );


    if (!container) {

        container =
            document.createElement(
                "div"
            );

        container.className =
            "toast-container";

        document.body.appendChild(
            container
        );

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `toast ${type}`;


    toast.textContent =
        message;


    container.appendChild(
        toast
    );


    setTimeout(() => {

        toast.style.animation =
            "toastOut .3s ease forwards";


        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3500);

}


/* =========================================================
   25. SAFE HTML
========================================================= */

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


/* =========================================================
   26. CLEANUP
========================================================= */

window.addEventListener(
    "beforeunload",
    () => {

        if (currentObjectURL) {

            URL.revokeObjectURL(
                currentObjectURL
            );

        }

    }
);