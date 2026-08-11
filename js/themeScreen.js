// ==============================
// Theme Selection Screen
// ==============================

function showThemeScreen(){

    let cards = "";

    themes.forEach(function(theme){

        cards += `

        <div
            class="theme-card"
            data-id="${theme.id}"

            style="background-image:url('${theme.background}')">

        <div class="theme-overlay">

            <img
                class="preview-paper"
                src="${theme.paper}">

            <img
                class="preview-envelope"
                src="${theme.envelope}">

            <img
                class="preview-decoration"
                src="${theme.decoration}">

        </div>

        <div class="theme-info">

            <h2>${theme.name}</h2>

            <p>${theme.subtitle}</p>

        </div>

    </div>

        `;

    });

    content.innerHTML = `

        <div class="theme-page">

            <h1 class="theme-title">

                🌸 Choose Your Theme

            </h1>

            <p class="theme-subtitle">

                Every celebration has its own feeling.

            </p>

            <div
                class="theme-container">

                ${cards}

            </div>

            <div class="navigation-buttons">

                <button
                    id="themeBackButton"
                    class="secondary-btn">

                    ← Back

                </button>

                <button
                    id="themeContinueButton"
                    class="primary-btn"
                    disabled>

                    Continue →

                </button>
            </div>

        </div>

    `;
    const themeCards = document.querySelectorAll(".theme-card");

    const continueButton =
        document.getElementById("themeContinueButton");

    themeCards.forEach(function(card){

        card.addEventListener("click", function(){

            themeCards.forEach(function(c){

                c.classList.remove("selected");

            });

            card.classList.add("selected");

            selectTheme(card.dataset.id);

            continueButton.disabled = false;

        });

    });
    continueButton.addEventListener("click", function(){

        goToNextScreen();

    });
    document
        .getElementById("themeBackButton")
        .addEventListener("click", function(){

            currentStep = 0;

            showCustomizeScreen();

        });

}