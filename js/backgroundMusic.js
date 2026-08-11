// ==============================
// Background Music Screen
// ==============================

function showBackgroundMusicScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            🌸 Background Music
        </h1>

        <p class="subtitle">

            Choose a soft background music that plays throughout the celebration.

        </p>

        <div class="song-section">

            <input
                type="text"
                id="musicTitle"
                placeholder="Music Title">

            <input
                type="file"
                id="musicFile"
                accept="audio/*"
                hidden>

            <button
                id="chooseMusicButton"
                class="primary-btn">

                🌸 Choose Background Music

            </button>

            <p
                id="selectedMusicFile"
                class="file-name">

                No music selected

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

    const musicTitle =
        document.getElementById("musicTitle");

    const musicFile =
        document.getElementById("musicFile");

    const selectedMusicFile =
        document.getElementById("selectedMusicFile");

    const chooseMusicButton =
        document.getElementById("chooseMusicButton");

    const continueButton =
        document.getElementById("continueButton");

    const backButton =
        document.getElementById("backButton");

    // Restore Saved Data

   musicTitle.value = backgroundMusic.title;

    if(backgroundMusic.file){

        selectedMusicFile.textContent =
            "🎵 " + backgroundMusic.file.name;

        chooseMusicButton.textContent =
            "✅ Music Selected";

    }

    // Auto Save

    musicTitle.addEventListener("input", function () {

        backgroundMusic.title = musicTitle.value;

    });

    chooseMusicButton.addEventListener("click", function(){

        musicFile.click();

    });

    musicFile.addEventListener("change", function(){

        if(musicFile.files.length > 0){

            backgroundMusic.file =
                musicFile.files[0];

            selectedMusicFile.textContent =
                "🎵 " + backgroundMusic.file.name;

            chooseMusicButton.textContent =
                "✅ Music Selected";

        }

}   );

    // Back Button

    backButton.addEventListener("click", function () {

        if (selectedOptions.includes("🎵 Song")) {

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

            showCustomizeScreen();

        }

    });

    // Continue Button

    continueButton.addEventListener("click", function () {

        if (
            backgroundMusic.title.trim() === "" ||
            backgroundMusic.file === null
        ) {

            showToast("🌸 Please enter both title and link.");

            return;

        }

        showToast("🌸 Background music saved!");

        goToNextScreen();

    });

}