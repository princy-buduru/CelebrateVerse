// ==============================
// Share Celebration Screen
// ==============================
async function saveCelebration() {

    try {

        const formData = new FormData();

        formData.append(
            "celebration",
            selectedCelebration.trim()
        );

        formData.append(
            "theme",
            selectedTheme.name
        );

        formData.append(
            "letter",
            letter
        );
        selectedPhotos.forEach(function(photo){

            formData.append(
                "photos",
                photo.file
            );

        });
        if (selectedSong.file) {

            formData.append(
                "song",
                selectedSong.file
            );

            formData.append(
                "songTitle",
                selectedSong.title
            );

        }
        if (backgroundMusic.file) {

            formData.append(
                "backgroundMusic",
                backgroundMusic.file
            );

            formData.append(
                "backgroundMusicTitle",
                backgroundMusic.title
            );

        }
        if (voiceMessage.file) {

            formData.append(
            "voiceMessage",
            voiceMessage.file
            );

        }

        const response = await fetch(
            "https://celebrateverse-iitm.onrender.com/save-celebration",
            {
                method: "POST",

                body: formData
            }
        );
        const data = await response.json();
        console.log("Save API Response:", data);
        celebrationId = data.celebrationId;

        return data.success;

    } catch (error) {

        console.error(error);

        return false;

    }

}

function showShareCelebrationScreen(){

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>

            🎉 Your Surprise is Ready!

        </h1>

        <p class="subtitle">

            Share it with someone special.

        </p>

        <div class="share-section">

            <button
                id="copyButton"
                class="primary-btn">

                📋 Copy Link

            </button>

            <button
                id="shareButton"
                class="secondary-btn">

                📤 Share Celebration

            </button>

        </div>

    `;

    document
        .getElementById("backButton")
        .addEventListener("click",function(){

            showPreviewScreen();

        });

    document
        .getElementById("copyButton")
        .addEventListener("click", async function(){

            const link =
                `${window.location.origin}${window.location.pathname}?celebration=${celebrationId}`;

            await navigator.clipboard.writeText(link);

            showToast("✅ Celebration link copied!");

            console.log(
                "Celebration Link:",
                link
            );

        });

    document
        .getElementById("shareButton")
        .addEventListener("click", async function(){

            const link =
                `${window.location.origin}${window.location.pathname}?celebration=${celebrationId}`;

            if (navigator.share) {

                try {

                    await navigator.share({

                        title: "🎉 CelebrateVerse",
                        text: "Someone created a special celebration for you. ❤️",
                        url: link

                    });

                } catch (error) {

                    console.log(
                        "Share cancelled:",
                        error
                    );

                }

            } else {

                await navigator.clipboard.writeText(link);

                showToast(
                    "📋 Sharing is not supported here. Link copied!"
                );

            }

        });
}