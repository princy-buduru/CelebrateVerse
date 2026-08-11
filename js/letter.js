// ==============================
// Letter Screen
// ==============================

function showLetterScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            💌 Write Your Letter
        </h1>

        <p class="subtitle">

            Some words stay in the heart forever.

        </p>

        <div class="letter-section">

            <textarea
                id="letterInput"
                maxlength="3000"
                placeholder="Dear Best Friend,Today I want to tell you..."
            ></textarea>

            <p id="letterCount">

                ✍️ 0 / 3000 Characters

            </p>

        </div>

        <div class="footer">

            <button
                id="continueButton"
                class="primary-btn">

                Continue ➜

            </button>

        </div>

    `;
    const letterInput =
        document.getElementById("letterInput");

    const letterCount =
        document.getElementById("letterCount");
    letterInput.value = letter;

    letterCount.textContent =
        `✍️ ${letter.length} / 3000 Characters`;
    letterInput.addEventListener("input", function () {

        letter = letterInput.value;

        letterCount.textContent =
            `✍️ ${letter.length} / 3000 Characters`;

    });

// ---------------- Back Button ----------------

const backButton =
    document.getElementById("backButton");

backButton.addEventListener("click", function () {

    if (selectedOptions.includes("📸 Photos")) {

        currentStep--;

        showPhotosScreen();

    } else {

        goToPreviousScreen();

    }

});

// ---------------- Continue Button ----------------

const continueButton =
    document.getElementById("continueButton");

continueButton.addEventListener("click", function () {

    showToast("💌 Letter saved!");

    goToNextScreen();

});

}

