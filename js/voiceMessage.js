// ==============================
// Voice Message Screen
// ==============================

function showVoiceMessageScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            🎙️ Voice Message
        </h1>

        <p class="subtitle">

            Leave a heartfelt message for someone special.

        </p>

        <div class="voice-section">

            <input
                type="file"
                id="voiceInput"
                accept="audio/*"
                hidden>

            <button
                id="chooseVoiceButton"
                class="primary-btn">

                🎙️ Choose Voice

            </button>

            <p id="voiceStatus">

                🎙️ No voice message selected.

            </p>

            <div
                id="voiceActions"
                style="display:none;">

                <button
                    id="previewVoiceButton"
                    class="secondary-btn">

                    🎧 Listen Before Sending

                </button>

                <button
                    id="removeVoiceButton"
                    class="secondary-btn">

                    🗑 Remove Voice

                </button>

            </div>

        </div>

        <div class="footer">

            <button
                id="continueButton"
                class="primary-btn">

                Continue ➜

            </button>

        </div>

    `;

    const voiceInput =
        document.getElementById("voiceInput");

    const chooseVoiceButton =
        document.getElementById("chooseVoiceButton");

    const voiceStatus =
        document.getElementById("voiceStatus");

    const continueButton =
        document.getElementById("continueButton");

    const backButton =
        document.getElementById("backButton");
    const voiceActions =
         document.getElementById("voiceActions");

    const previewVoiceButton =
        document.getElementById("previewVoiceButton");

    const removeVoiceButton =
        document.getElementById("removeVoiceButton");
    const previewAudio =
        new Audio();

    // Restore saved voice

    // Restore saved voice

    if (voiceMessage.url !== "") {

        voiceStatus.textContent =
            "💖 Your voice message is ready.";

        chooseVoiceButton.textContent =
            "🎙️ Change Voice";

        voiceActions.style.display = "flex";
        previewAudio.src =
            voiceMessage.url;

    }

    // Choose voice

    chooseVoiceButton.addEventListener("click", function () {

        voiceInput.click();

    });

    // Save voice

    voiceInput.addEventListener("change", function () {

        const file = voiceInput.files[0];

        if (!file) return;

        voiceMessage = {

            name: file.name,

            url: URL.createObjectURL(file),
            file: file

        };
        voiceStatus.textContent =
            "💖 Your voice message is ready.";

        chooseVoiceButton.textContent =
            "🎙️ Change Voice";

        voiceActions.style.display = "flex";
        previewAudio.src =
            voiceMessage.url;

        showToast("🎙️ Voice message selected!");

       
    });

    // Back

    backButton.addEventListener("click", function () {

        if (selectedOptions.includes("🌸 Background Music")) {

            currentStep--;

            showBackgroundMusicScreen();

        }

        else if (selectedOptions.includes("🎵 Song")) {

            currentStep--;

            showSongScreen();

        }

        else if (selectedOptions.includes("💌 Letter")) {

            currentStep--;

            showLetterScreen();

        }

        else if (selectedOptions.includes("📸 Photos")) {

            currentStep--;

            showPhotosScreen();

        }

        else {

            goToPreviousScreen();

        }

    });

    // Continue

    continueButton.addEventListener("click", function () {

        if (voiceMessage.url === "") {

            showToast("🎙️ Please choose a voice message.");

            return;

        }

        showToast("🎙️ Voice message saved!");

        goToNextScreen();

    });
    // ---------------- Preview Voice ----------------

    previewVoiceButton.addEventListener("click", function () {

        if (previewAudio.paused) {

            previewAudio.play();

            previewVoiceButton.textContent =
                "⏸ Pause Preview";

        }

        else {

            previewAudio.pause();

            previewVoiceButton.textContent =
                "🎧 Listen Before Sending";

        }

    });

    previewAudio.addEventListener("ended", function () {

        previewVoiceButton.textContent =
            "🎧 Listen Before Sending";

    });
    // ---------------- Remove Voice ----------------

    removeVoiceButton.addEventListener("click", function () {

        showDialog(

            "🎙️ Remove Voice Message?",

            "This will remove your selected voice message.",

            function () {

                previewAudio.pause();

                previewAudio.src = "";

                voiceMessage = {

                    name: "",

                    url: ""

                };

                voiceStatus.textContent =
                    "🎙️ No voice message selected.";

                chooseVoiceButton.textContent =
                    "🎙️ Choose Voice";

                previewVoiceButton.textContent =
                    "🎧 Listen Before Sending";

                voiceActions.style.display = "none";

                showToast("🗑️ Voice message removed.");

            }

        );

    });

}