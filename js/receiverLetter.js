// ==============================
// Receiver Letter Intro Screen
// ==============================

function showReceiverLetterIntroScreen(){

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">

                ${getThemeDecoration()}

                <img
                    id="openLetterEnvelope"
                    class="receiver-envelope"
                    src="${getThemeEnvelope()}"
                    alt="Envelope">

                <h2>

                    Someone wanted
                    to tell you something...

                </h2>

                <p class="subtitle">

                    Take your time.

                    <br><br>

                    When you're ready...

                </p>

                <p class="tap-text">

                    Tap the envelope to read your letter

                </p>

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

    document
        .getElementById("openLetterEnvelope")
        .addEventListener("click",function(){

            showReceiverLetterScreen();

        });

}
// ==============================
// Receiver Letter Screen
// ==============================

function showReceiverLetterScreen(){

    content.innerHTML = `

        <div
            class="receiver-page"
            style="${getThemeStyle()}">

            <div class="receiver-container">

                ${getThemeDecoration()}

                <div class="letter-header">

                    <div class="letter-icon">

                        💌

                    </div>

                    <h1>

                         A Letter For You

                    </h1>

                    <div class="letter-divider">

                        ❀ ───────── ❀

                    </div>

                </div>

               <div
                    class="letter-paper"

                    style="
                        background-image:url('${getThemePaper()}');
                        background-size:cover;
                        background-position:center;
                    ">

                    <div class="paper-fold"></div>

                    <div class="letter-content">

                        ${receiverCelebration.letter.replace(/\n/g,"<br>")}

                    </div>

                </div>

                

                <button
                    id="continueButton"
                    class="primary-btn">

                    🎵 Continue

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
    const letterContent =
        document.querySelector(".letter-content");

    if(letterContent){

        letterContent.style.color =
            getThemeTextColor();

    }
    applyThemeToButtons();

    document
        .getElementById("continueButton")
        .addEventListener("click",function(){

            goToNextReceiverScreen();

        });

}