// ==============================
// Receiver Photos Screen
// ==============================

function showReceiverPhotosScreen(){

    const photoPath =
        receiverPhotos[receiverPhotoIndex];

    const photo =
        `https://celebrateverse-iitm.onrender.com/uploads/${photoPath}`;
    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">
            <div class="receiver-container">
                ${getThemeDecoration()}

                <p class="memory-count">

                    ❤️ Memory ${receiverPhotoIndex + 1}
                    of ${receiverPhotos.length}

                </p>

                <img
                    class="receiver-photo"
                    src="${photo}">

                <p
                    id="memoryMessage"
                    class="memory-message">

                    Take a moment to enjoy this memory... ❤️

                </p>

                <button
                    id="nextMemoryButton"
                    class="primary-btn hidden">

                    💖 Next Memory

                </button>
            </div>

        </div>

    `;
    applyThemeToButtons();
    const container =
        document.querySelector(".receiver-container");

    if(container){

        container.style.setProperty(
            "--card-color",
            getThemeCardColor()
        );

    }
    const memoryCount =
        document.querySelector(".memory-count");

    if(memoryCount){

        memoryCount.style.color =
            getThemeTextColor();

    }

    const nextMemoryButton =
        document.getElementById("nextMemoryButton");

    const memoryMessage =
        document.getElementById("memoryMessage");

    setTimeout(function(){

        memoryMessage.classList.add("fade-out");

        setTimeout(function(){

            memoryMessage.style.display = "none";

            nextMemoryButton.classList.remove("hidden");

        },3000);

    },2000);

    nextMemoryButton.addEventListener("click", nextReceiverPhoto);

}
function nextReceiverPhoto(){

    receiverPhotoIndex++;

    if(receiverPhotoIndex >= receiverPhotos.length){

        goToNextReceiverScreen();

        return;

    }

    showReceiverPhotosScreen();

}