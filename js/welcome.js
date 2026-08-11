// ==============================
// Welcome Screen
// ==============================

function showWelcomeScreen() {

    content.innerHTML = `

        <h1>🎉 Welcome to CelebrateVerse</h1>

        <p>

            Every celebration tells a story.<br>
            Let's create yours.

        </p>

        <div class="footer">

            <button
                id="startButton"
                class="primary-btn">

                🎁 Start Journey

            </button>

        </div>

    `;

    const startButton =
        document.getElementById("startButton");

    startButton.addEventListener("click", function () {

        showCelebrationScreen();

    });

}

// Start the App
const urlCelebrationId =
    getCelebrationIdFromURL();

if (urlCelebrationId) {

    celebrationId = urlCelebrationId;

    loadReceiverCelebration().then(function(loaded){

        if (loaded) {

            showReceiverLoadingScreen();

        } else {

            showWelcomeScreen();

        }

    });

} else {

    showWelcomeScreen();

}