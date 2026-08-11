// ==============================
// Song Screen
// ==============================

function showSongScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            🎵 Add a Song
        </h1>

        <p class="subtitle">

            Choose a song that reminds you of this special person.

        </p>

        <div class="song-section">

            <input
                type="text"
                id="songTitle"
                placeholder="Song Title">

            <input
                type="file"
                id="songFile"
                accept="audio/*"
                hidden>

            <button
                id="chooseSongButton"
                class="primary-btn">

                🎵 Choose Song

            </button>

            <p
                id="selectedSongFile"
                class="file-name">

                No song selected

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

    const songTitle =
        document.getElementById("songTitle");

    const songFile =
        document.getElementById("songFile");

    const selectedSongFile =
        document.getElementById("selectedSongFile");
    const chooseSongButton =
        document.getElementById("chooseSongButton");

    const continueButton =
        document.getElementById("continueButton");

    const backButton =
        document.getElementById("backButton");

    // Restore saved data

    songTitle.value = selectedSong.title;

    if(selectedSong.file){

        selectedSongFile.textContent =
            selectedSong.file.name;

    }
    // Auto Save

    songTitle.addEventListener("input", function () {

        selectedSong.title = songTitle.value;

    });

    songFile.addEventListener("change", function(){

        if(songFile.files.length > 0){

            selectedSong.file =
                songFile.files[0];

            selectedSongFile.textContent =
                "🎵 " + selectedSong.file.name;

            chooseSongButton.textContent =
                "✅ Song Selected";

        }

    });
    // Back

    backButton.addEventListener("click", function () {

        if (selectedOptions.includes("💌 Letter")) {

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
    chooseSongButton.addEventListener("click", function(){

        songFile.click();

    });

    // Continue

    continueButton.addEventListener("click", function () {

        if (

            selectedSong.title.trim() === "" ||

            selectedSong.file === null

        ){

            showToast("🎵 Please enter both title and link.");

            return;

        }

        showToast("🎵 Song saved!");

        goToNextScreen();

    });

}