// ==============================
// Celebration Screen
// ==============================

function showCelebrationScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            🎉 Choose Your Celebration
        </h1>

        <p class="subtitle">

            Pick the special moment you want to celebrate

        </p>

        <div class="celebration-grid"
             id="celebrationGrid">

        </div>

        <div class="footer">

            <button
                id="continueButton"
                class="primary-btn"
                disabled>

                Continue ➜

            </button>

        </div>

    `;

    const celebrationGrid =
        document.getElementById("celebrationGrid");

    celebrations.forEach(function (celebration) {

        celebrationGrid.innerHTML += `

            <button class="celebration">

                ${celebration}

            </button>

        `;

    });

    const buttons =
        document.querySelectorAll(".celebration");

    const continueButton =
        document.getElementById("continueButton");
    // Restore selected celebration
    buttons.forEach(function (button) {

        if (button.textContent === selectedCelebration) {

            button.classList.add("selected");

            continueButton.disabled = false;

        }

    });

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

    // Same celebration selected again
            if (selectedCelebration === button.textContent) {

                return;

            }

    // Different celebration selected
    
    if (
        selectedCelebration !== "" &&
        selectedCelebration !== button.textContent
    ) {

        const newCelebration = button.textContent;

        showDialog(

            "🌸 Start New Celebration?",

            "Changing the celebration will remove all your current memories.",

            function () {

                resetCelebrationData();

                buttons.forEach(function (btn) {

                    btn.classList.remove("selected");

                });

                buttons.forEach(function (btn) {

                    if (btn.textContent === newCelebration) {

                        btn.classList.add("selected");

                    }

                });

                selectedCelebration = newCelebration;

                continueButton.disabled = false;

            }

        );

        return;

    }
    // First celebration selection
            buttons.forEach(function (btn) {

                btn.classList.remove("selected");

            });

            button.classList.add("selected");

            selectedCelebration = button.textContent;

            continueButton.disabled = false;

        });

    });

    document
        .getElementById("backButton")
        .addEventListener("click", function () {

            showWelcomeScreen();

        });

    continueButton.addEventListener("click", function () {

        showCustomizeScreen();

    });

}