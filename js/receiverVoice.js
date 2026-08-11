// ==============================
// Receiver Voice Message Screen
// ==============================

function showReceiverVoiceScreen(){

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">

                ${getThemeDecoration()}

                <h2>

                    🎙️ A Voice Just For You

                </h2>

                <p class="subtitle">

                    Some feelings are best heard,
                    not just read.

                </p>

                <div
                    id="voiceMic"
                    class="voice-mic">

                    🎙️

                </div>

                <button
                    id="playVoiceButton"
                    class="primary-btn">

                    ▶ Play Voice Message

                </button>

                <button
                    id="continueButton"
                    class="primary-btn">

                    Continue →

                </button>

                <audio
                    id="voicePlayer">

                </audio>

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
    const player =
        document.getElementById("voicePlayer");

    const playButton =
        document.getElementById("playVoiceButton");

    const mic =
        document.getElementById("voiceMic");
    if(receiverCelebration.voiceMessage){

        player.src =
            `https://celebrateverse-iitm.onrender.com/uploads/${receiverCelebration.voiceMessage}`;

    }
    playButton.addEventListener("click",function(){

        if(player.paused){
            backgroundPlayer.volume = 0.20;

            player.play();

            playButton.textContent =
                "⏸ Pause Voice";

            mic.classList.add("speaking");

        }

        else{

            player.pause();

            playButton.textContent =
                "▶ Play Voice Message";

            mic.classList.remove("speaking");

        }

    });
    player.addEventListener("ended",function(){
        backgroundPlayer.volume = 1;

        playButton.textContent =
            "▶ Play Voice Message";

        mic.classList.remove("speaking");

    });
    document
        .getElementById("continueButton")
        .addEventListener("click",function(){

            player.pause();
            backgroundPlayer.volume = 1;

            goToNextReceiverScreen();

        });

}