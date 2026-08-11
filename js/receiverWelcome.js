// ==============================
// Receiver Loading Screen
// ==============================

function showReceiverLoadingScreen() {
    const urlCelebrationId =
        getCelebrationIdFromURL();

    console.log(
        "Celebration ID from URL:",
        urlCelebrationId
    );

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">
                
                ${getThemeDecoration()}

                <h1>

                    ✨ Preparing Your Surprise...

                </h1>

                <p class="subtitle">

                    Just a moment...

                </p>

                <div class="loading-heart">

                ❤️

                </div>

            </div>
        </div>

    `;
    const container =
        document.querySelector(".receiver-container");

    if(container){

        container.style.setProperty(
            "--card-color",
            getThemeCardColor()
        );

    }

    setTimeout(function () {
        showReceiverWelcomeScreen();

    }, 5000);

}
// ==============================
// Receiver Welcome Screen
// ==============================

function showReceiverWelcomeScreen() {

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">
                ${getThemeDecoration()}
                <h1>

                    ✨ CelebrateVerse ✨

                </h1>

                <p class="subtitle">

                    Someone special
                    has prepared
                    something just for you.

                </p>

                <img
                    id="openEnvelope"

                    class="receiver-envelope"

                    src="${getThemeEnvelope()}"

                    alt="Envelope">
                <p class="tap-text">

                    Tap the envelope to open your surprise

                </p>

                <button
                    id="laterButton"
                    class="secondary-btn">

                    🌸 Maybe Later

                </button>

            </div>
        </div>

    `;
    const container =
        document.querySelector(".receiver-container");

    if(container){

        container.style.setProperty(
            "--card-color",
            getThemeCardColor()
        );

    }

    document
        .getElementById("openEnvelope")
        .addEventListener("click", function () {

            receiverPhotos = receiverCelebration.photos || [];

            receiverPhotoIndex = 0;
            if(receiverCelebration.backgroundMusic){

                backgroundPlayer.src =
                    `https://celebrateverse-iitm.onrender.com/uploads/${receiverCelebration.backgroundMusic}`;

                backgroundPlayer.volume = 1;

                backgroundPlayer.play();

            }
            receiverStep = 0;

            createReceiverFlow();

            goToNextReceiverScreen();

        });

    document
        .getElementById("laterButton")
        .addEventListener("click", function () {

            showMaybeLaterScreen();

        });

}
// ==============================
// Maybe Later Screen
// ==============================

function showMaybeLaterScreen() {

    content.innerHTML = `
        
        <div
            class="receiver-page"
            style="${getThemeStyle()}">
            <div class="receiver-container">
                ${getThemeDecoration()}

                <div class="sad-face">

                    🥺

                </div>

                <h2>

                    Wait... that's the
                    "Maybe Later" button!

                </h2>

                <p class="subtitle">

                    The surprise is waiting
                    just for you. 💖

                </p>

                <img
                    id="openAgainEnvelope"
                    class="receiver-envelope"
                    src="${getThemeEnvelope()}"
                    alt="Envelope">

                <p class="tap-text">

                    Tap the envelope to continue

                </p>

            </div>
        </div>

    `;
    const container =
        document.querySelector(".receiver-container");

    if(container){

        container.style.setProperty(
            "--card-color",
            getThemeCardColor()
        );

    }

    const openEnvelope =
        document.getElementById("openAgainEnvelope");

    openEnvelope.addEventListener("click", function () {

        openEnvelope.style.transform = "scale(0.95)";

        setTimeout(function(){

            receiverPhotos = receiverCelebration.photos || [];

            receiverPhotoIndex = 0;

            receiverStep = 0;

            createReceiverFlow();

            goToNextReceiverScreen();

        },150);

    });
}