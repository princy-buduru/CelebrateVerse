// ==============================
// CelebrateVerse Global Data
// ==============================

const content = document.getElementById("content");

// ---------------- Celebrations ----------------

const celebrations = [
    "🎂 Birthday",
    "❤️ Valentine's Day",
    "👩 Mother's Day",
    "👨 Father's Day",
    "🤝 Friendship Day",
    "🎓 Graduation Day",
    "🎄 Christmas",
    "🎊 New Year"
];

// ---------------- Customize Options ----------------

const options = [
    "📸 Photos",
    "💌 Letter",
    "🎵 Song",
    "🌸 Background Music",
    "🎙️ Voice Message"
];

// ---------------- User Data ----------------

let selectedCelebration = "";
let celebrationId = "";
let receiverCelebration = null;
function getCelebrationIdFromURL() {

    const params =
        new URLSearchParams(window.location.search);

    return params.get("celebration");

}
async function loadReceiverCelebration() {

    try {

        const response = await fetch(
            `https://celebrateverse-iitm.onrender.com/get-celebration/${celebrationId}`
        );

        const data = await response.json();

        console.log(
            "Receiver Celebration Response:",
            data
        );

        if (!data.success) {

            showToast("❌ Celebration not found.");

            return false;

        }

        receiverCelebration =
            data.celebration;

        console.log(
            "Receiver Celebration Loaded:",
            receiverCelebration
        );

        return true;

    } catch (error) {

        console.error(
            "Failed to load celebration:",
            error
        );

        showToast(
            "❌ Unable to load celebration."
        );

        return false;

    }

}
let previousCelebration = "";

let selectedOptions = [];

let selectedPhotos = [];

let letter = "";

let selectedSong = {

    title: "",

    file: null

};

let backgroundMusic = {

    title: "",

    file: null

};

let voiceMessage = {

    name: "",

    url: ""

};
// ==============================
// Background Music Player
// ==============================

const backgroundPlayer = new Audio();

backgroundPlayer.loop = true;
let receiverPhotoIndex = 0;

let receiverPhotos = [];
let receiverFlow = [];

let receiverStep = 0;
function displayPhotos() {

    const photoPreview =
        document.getElementById("photoPreview");

    if (!photoPreview) return;

    photoPreview.innerHTML = "";

    const photoCount =
        document.getElementById("photoCount");

    if(photoCount){

        photoCount.textContent =
            `📸 ${selectedPhotos.length} / 10 Photos Selected`;

    }

    selectedPhotos.forEach(function(photo,index){

        const photoCard =
            document.createElement("div");

        photoCard.classList.add("photo-card");

        const image =
            document.createElement("img");

        image.src = photo.url;

        image.classList.add("preview-image");

        const removeButton =
            document.createElement("button");

        removeButton.innerHTML = "❌";

        removeButton.classList.add("remove-photo");

        removeButton.addEventListener("click", function(){

            selectedPhotos.splice(index,1);

            displayPhotos();

            showToast("🗑️ Photo removed.");

        });

        photoCard.appendChild(image);

        photoCard.appendChild(removeButton);

        photoPreview.appendChild(photoCard);

    });

}
// ==============================
// Toast Notification
// ==============================

function showToast(message){

    const toast =
        document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function(){

        toast.classList.remove("show");

    },2000);

}
// ---------------- Navigation ----------------

let currentStep = 0;

let screenFlow = [];
function createScreenFlow() {

    screenFlow = [];

    // 🌸 Theme Selection always comes first
    screenFlow.push(showThemeScreen);

    const screens = {

        "📸 Photos": showPhotosScreen,

        "💌 Letter": showLetterScreen,

        "🎵 Song": showSongScreen,

        "🌸 Background Music": showBackgroundMusicScreen,

        "🎙️ Voice Message": showVoiceMessageScreen

    };

    selectedOptions.forEach(function(option){

        screenFlow.push(screens[option]);

    });

}
function goToNextScreen(){ 
    if(currentStep >= screenFlow.length){ 
        showPreviewScreen(); 
        return; 
    } 
    const nextScreen = screenFlow[currentStep]; 
    currentStep++; 
    nextScreen(); 
}
function goToPreviousScreen(){

    if(currentStep <= 1){

        currentStep = 0;

        showCustomizeScreen();

        return;

    }

    currentStep -= 2;

    goToNextScreen();

}
function showLetterScreen(){

    alert("Letter Screen");

}

function showSongScreen(){

    alert("Song Screen");

}



// ==============================
// Reset Celebration Data
// ==============================

function resetCelebrationData(){

    selectedOptions = [];

    selectedPhotos = [];

    letter = "";

    selectedSong = {

        title: "",

        file: null

    };

    backgroundMusic = {

        title: "",

        file: null

    };

    voiceMessage = {

    name: "",

    url: ""

    };

    currentStep = 0;

    screenFlow = [];

}
// ==============================
// Confirmation Dialog
// ==============================

function showDialog(title,message,onConfirm){

    const overlay =
        document.getElementById("dialogOverlay");

    document.getElementById("dialogTitle")
        .textContent = title;

    document.getElementById("dialogMessage")
        .textContent = message;

    overlay.classList.remove("hidden");

    document.getElementById("dialogCancel").onclick =
    function(){

        overlay.classList.add("hidden");

    };

    document.getElementById("dialogConfirm").onclick =
    function(){

        overlay.classList.add("hidden");

        onConfirm();

    };

}
// ==============================
// Receiver Flow
// ==============================
function createReceiverFlow(){

    receiverFlow = [];

    if (
        receiverCelebration.photos &&
        receiverCelebration.photos.length > 0
    ) {

        receiverFlow.push(
            showReceiverPhotosScreen
        );

    }

    if (
        receiverCelebration.letter &&
        receiverCelebration.letter.trim() !== ""
    ) {

        receiverFlow.push(
            showReceiverLetterIntroScreen
        );

    }

    if (
        receiverCelebration.song
    ) {

        receiverFlow.push(
            showReceiverSongScreen
        );

    }

    if (
        receiverCelebration.voiceMessage
    ) {

        receiverFlow.push(
            showReceiverVoiceScreen
        );

    }

}

function goToNextReceiverScreen(){

    if(receiverStep >= receiverFlow.length){

        showReceiverEndScreen();

        return;

    }

    const nextScreen =receiverFlow[receiverStep];

    receiverStep++;

    nextScreen();

}
// ==============================
// Developer Test
// ==============================

function testReceiver(){

    showReceiverLoadingScreen();

}
