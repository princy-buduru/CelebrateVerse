// ==============================
// Receiver Song Screen
// ==============================

function showReceiverSongScreen(){

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">

                ${getThemeDecoration()}

                <h2>

                    🎵 A Song For You

                </h2>

                <p class="subtitle">

                    Close your eyes...

                    <br>

                    and enjoy this special song.

                </p>

                <div
                    id="vinylRecord"
                    class="vinyl-record">

                    <div class="vinyl-center"></div>

                </div>
                <audio
                    id="songPlayer">

                </audio>
                <p class="now-playing">

                    🎵 Now Playing

                </p>

                <h3 class="song-title">

                    ${receiverCelebration.songTitle}
                </h3>

                <button
                    id="playSongButton"
                    class="primary-btn">

                    ▶ start listening

                </button>

                <button
                    id="continueButton"
                    class="primary-btn">

                    Continue →

                </button>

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
        document.getElementById("songPlayer");

    const playButton =
        document.getElementById("playSongButton");

    const vinyl =
        document.getElementById("vinylRecord");
    if(receiverCelebration.song){

        player.src =
          `https://celebrateverse-iitm.onrender.com/uploads/${receiverCelebration.song}`;

    }
    playButton.addEventListener("click",function(){

        if(player.paused){
            backgroundPlayer.pause();

            player.play();

            playButton.textContent =
                "⏸ Pause Music";

            vinyl.classList.add("spinning");

        }

        else{

            player.pause();

            playButton.textContent =
                "▶ start listening";

            vinyl.classList.remove("spinning");

        }

    });
    player.addEventListener("ended",function(){
        backgroundPlayer.play();

        playButton.textContent =
            "▶ start listening";

        vinyl.classList.remove("spinning");

    });
    document
        .getElementById("continueButton")
        .addEventListener("click",function(){

            player.pause();
            backgroundPlayer.play();

            goToNextReceiverScreen();

        });

}