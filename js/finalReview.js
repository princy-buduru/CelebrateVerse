// ==============================
// Final Review Screen
// ==============================

function showPreviewScreen(){

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>

            ✨ Final Review

        </h1>

        <p class="subtitle">

            Your celebration is ready.

        </p>

        <div id="reviewCards">

        </div>

        <div class="footer">

            <button
                type="button"
                id="createButton"
                class="primary-btn">

                💖 Create Celebration

            </button>

        </div>

    `;

    const reviewCards =
        document.getElementById("reviewCards");

    createReviewCards(reviewCards);

    document
        .getElementById("backButton")
        .addEventListener("click",function(){

            showCustomizeScreen();

        });

    document
        .getElementById("createButton")
        .addEventListener("click", async function(){

            showToast("🎉 Creating Celebration...");

            const success = await saveCelebration();

            if(success){

                showShareCelebrationScreen();

            }else{

                showToast("❌ Failed to save celebration.");

            }

        });

}
function createReviewCards(reviewCards){

    // Photos

    if(selectedOptions.includes("📸 Photos")){

        reviewCards.innerHTML += `

            <div class="review-card">

                <h3>📸 Photos</h3>

                <p>

                    ${selectedPhotos.length}
                    Beautiful Memories

                </p>

                <button
                    class="edit-btn"
                    onclick="showPhotosScreen()">

                    ✏ Edit

                </button>

            </div>

        `;

    }

    // Letter

    if(selectedOptions.includes("💌 Letter")){

        reviewCards.innerHTML += `

            <div class="review-card">

                <h3>💌 Letter</h3>

                <p>

                    A heartfelt letter

                </p>

                <button
                    class="edit-btn"
                    onclick="showLetterScreen()">

                    ✏ Edit

                </button>

            </div>

        `;

    }

    // Song

    if(selectedOptions.includes("🎵 Song")){

        reviewCards.innerHTML += `

            <div class="review-card">

                <h3>🎵 Song</h3>

                <p>

                    ${selectedSong.title}

                </p>

                <button
                    class="edit-btn"
                    onclick="showSongScreen()">

                    ✏ Edit

                </button>

            </div>

        `;

    }

    // Background Music

    if(selectedOptions.includes("🌸 Background Music")){

        reviewCards.innerHTML += `

            <div class="review-card">

                <h3>🌸 Background Music</h3>

                <p>

                    ${backgroundMusic.title}

                </p>

                <button
                    class="edit-btn"
                    onclick="showBackgroundMusicScreen()">

                    ✏ Edit

                </button>

            </div>

        `;

    }

    // Voice

    if(selectedOptions.includes("🎙️ Voice Message")){

        reviewCards.innerHTML += `

            <div class="review-card">

                <h3>🎙️ Voice Message</h3>

                <p>

                    Your voice is ready

                </p>

                <button
                    class="edit-btn"
                    onclick="showVoiceMessageScreen()">

                    ✏ Edit

                </button>

            </div>

        `;

    }

}