// ==============================
// Photos Screen
// ==============================

function showPhotosScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            📸 Add Your Photos
        </h1>

        <p class="subtitle">

            Upload up to 10 beautiful memories

        </p>

        <h3 id="photoCount">

            📸 0 / 10 Photos Selected

        </h3>
        <div class="photo-section">

            <input
                type="file"
                id="photoInput"
                accept="image/*"
                multiple
                hidden>

            <button
                id="choosePhotosButton"
                class="primary-btn">

                📸 Choose Photos

            </button>

            <div id="photoPreview">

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

    const backButton =
        document.getElementById("backButton");

    const choosePhotosButton =
        document.getElementById("choosePhotosButton");

    const photoInput =
        document.getElementById("photoInput");
    const continueButton =
    document.getElementById("continueButton");

    // ---------------- Back ----------------

    backButton.addEventListener("click", function(){

        goToPreviousScreen();

    });

    // ---------------- Choose Photos ----------------

    choosePhotosButton.addEventListener("click", function () {

        photoInput.click();

    });

    // ---------------- Upload ----------------

    photoInput.addEventListener("change", function () {

        const files = photoInput.files;

        for (let i = 0; i < files.length; i++) {

            const file = files[i];

            const alreadyExists =
                selectedPhotos.some(function (photo) {

                    return photo.name === file.name;

                });

            if(alreadyExists){
                showToast("🌸 This photo is already added.");
            }
            else if(selectedPhotos.length >= 10){

                showToast("📸 Maximum 10 photos allowed.");

            }
            else{

                selectedPhotos.push({

                    name: file.name,

                    file: file,

                    url: URL.createObjectURL(file)

                });

                console.log(selectedPhotos);

            }

        }

        displayPhotos();

    });
    continueButton.addEventListener("click", function(){

        goToNextScreen();

    });

    displayPhotos();

}