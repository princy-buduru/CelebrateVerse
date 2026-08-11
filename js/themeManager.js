// ==============================
// Theme Manager
// ==============================

function getThemeStyle(){

    const theme = getTheme();

    return `
        background-image:url('${theme.background}');
        background-size:cover;
        background-position:center;
        background-repeat:no-repeat;
    `;

}

function getThemeDecoration(){

    const theme = getTheme();

    return `

        <div class="receiver-background">

            <img
                class="receiver-decoration"
                src="${theme.decoration}"
                alt="Decoration">

        </div>

    `;

}

function getThemePaper(){

    return getTheme().paper;

}

function getThemeEnvelope(){

    return getTheme().envelope;

}
function getThemePrimaryColor(){

    return getTheme().primary;

}
function getThemeCardColor(){

    return getTheme().card;

}
function getThemeTextColor(){

    return getTheme().textColor;

}
function getThemeButtonTextColor(){

    return getTheme().buttonTextColor;

}
/// ==============================
// Apply Theme To Receiver Buttons
// ==============================

function applyThemeToButtons(){

    const buttons =
        document.querySelectorAll(".primary-btn");

    if(buttons.length === 0){

        return;

    }

    buttons.forEach(function(button){

        button.style.background =
            getThemePrimaryColor();

        button.style.color =
            getThemeButtonTextColor();

    });

}