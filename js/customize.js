// ==============================
// Customize Screen
// ==============================

function showCustomizeScreen() {

    content.innerHTML = `

        <div class="top-bar">

            <button
                id="backButton"
                class="secondary-btn">

                ⬅ Back

            </button>

        </div>

        <h1>
            ✨ Customize Your Celebration
        </h1>

        <p class="subtitle">

            Choose what you'd like to include

        </p>

        <div
            class="options-list"
            id="optionsList">

        </div>

        <div class="footer">

            <button
                id="continueButton"
                class="primary-btn"
                disabled>

                Continue ➜

            </button>

        </div>

    `;

    const optionsList =
        document.getElementById("optionsList");

    options.forEach(function(option){

        optionsList.innerHTML += `

            <label class="option-item">

                <input
                    type="checkbox"
                    value="${option}">

                ${option}

            </label>

        `;

    });

    const continueButton =
        document.getElementById("continueButton");

    const checkboxes =
        document.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach(function(checkbox){

    checkbox.addEventListener("change", function(){

        selectedOptions = [];

        checkboxes.forEach(function(box){

            if(box.checked){

                selectedOptions.push(box.value);

                box.parentElement.classList.add("selected");

            }
            else{

                box.parentElement.classList.remove("selected");

            }

        });

        continueButton.disabled =
            selectedOptions.length === 0;

    });

});

    document
        .getElementById("backButton")
        .addEventListener("click", function(){

            showCelebrationScreen();

        });

    continueButton.addEventListener("click", function(){

        console.log(selectedOptions);

        currentStep = 0;

        createScreenFlow();

        goToNextScreen();

});
}