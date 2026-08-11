// ==============================
// Receiver End Screen
// ==============================

function showReceiverEndScreen(){

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">

                ${getThemeDecoration()}

                <h1>

                    ✨ Thank You ✨

                </h1>

                <p class="subtitle">

                    Thank you for taking this journey.

                    <br><br>

                    I hope these memories
                    made you smile today.

                </p>

                <div class="end-heart">

                    ❤️

                </div>

                <p class="end-message">

                    Made with love,
                    just for you.

                </p>

                <h3>

                    🌸 CelebrateVerse

                </h3>
                <div class="end-buttons">

                    <button
                        id="replayButton"
                        class="primary-btn">

                    💖 Relive Celebration

                    </button>

                    <button
                        id="closeButton"
                            class="secondary-btn">

                            🌸 Close Celebration

                    </button>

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
    applyThemeToButtons();

    document
        .getElementById("replayButton")
        .addEventListener("click", function(){

            receiverStep = 0;

            receiverPhotoIndex = 0;

            showReceiverLoadingScreen();

        });

    document
        .getElementById("closeButton")
        .addEventListener("click", function(){

            backgroundPlayer.pause();

            backgroundPlayer.currentTime = 0;

            content.innerHTML = `

                <div
                    class="receiver-page"
                    style="${getThemeStyle()}">

                    <div class="receiver-container">

                        ${getThemeDecoration()}

                        <h1>

                            🌸 Celebration Complete

                        </h1>

                        <p class="subtitle">

                            Thank you for celebrating.

                            <br><br>

                            You can now safely close this page.

                        </p>

                    </div>

                </div>

            `;

        });

}