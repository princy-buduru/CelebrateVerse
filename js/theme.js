// ==============================
// CelebrateVerse Themes
// ==============================

const themes = [

    {
        id: "cherry",
        name: "🌸 Cherry Blossom",
        subtitle: "Elegant • Warm • Heartfelt",
        primary: "#F75C9B",
        card: "#FFF6FB",
        textColor: "#5A2A3B",
        buttonTextColor: "#FFFFFF",
        background: "assets/backgrounds/cherry-background.jpg",
        paper: "assets/paper/cherry-paper.jpg",
        envelope: "assets/icons/cherry-envelope.png",
        decoration: "assets/flowers/cherry-petals.png"
    },

    {
        id: "ocean",
        name: "🌊 Ocean Breeze",
        subtitle: "Calm • Peaceful • Fresh",
        primary: "#4DA8DA",
        card:"#F2FAFF",
        textColor:"#0D3B66",
        buttonTextColor: "#FFFFFF",
        background: "assets/backgrounds/ocean-background.jpg",
        paper: "assets/paper/ocean-paper.jpg",
        envelope: "assets/icons/ocean-envelope.png",
        decoration: "assets/flowers/ocean-bubbles.png"
    },

    {
        id: "night",
        name: "🌙 Midnight Sky",
        subtitle: "Dreamy • Peaceful • Stars",
        primary: "#6C63FF", 
        card:"#e4e4ed",
        textColor:"#FFFFFF",
        buttonTextColor: "#FFFFFF",
        background: "assets/backgrounds/night-background.jpg",
        paper: "assets/paper/night-paper.jpg",
        envelope: "assets/icons/night-envelope.png",
        decoration: "assets/flowers/night-stars.png"
    },

    {
        id: "sunflower",
        name: "🌻 Sunflower Garden",
        subtitle: "Bright • Happy • Cheerful",
        primary: "#F4B400",
        card:"#FFFBEA",
        textColor:"#4B3317",
        buttonTextColor: "#201802",
        background: "assets/backgrounds/sunflower-background.jpg",
        paper: "assets/paper/sunflower-paper.jpg",
        envelope: "assets/icons/sunflower-envelope.png",
        decoration: "assets/flowers/sunflower-petals.png"
    },

    {
        id: "autumn",
        name: "🍂 Autumn Memories",
        subtitle: "Vintage • Cozy • Warm",
        primary: "#C97B36",
        card:"#FFF7F0",
        textColor:"#5B3A29",
        buttonTextColor:"#FFF7F0",
        background: "assets/backgrounds/autumn-background.jpg",
        paper: "assets/paper/autumn-paper.jpg",
        envelope: "assets/icons/autumn-envelope.png",
        decoration: "assets/flowers/autumn-leaves.png"
    }

];

let selectedTheme = themes[0];

function selectTheme(themeId){

    selectedTheme = themes.find(function(theme){

        return theme.id === themeId;

    });

}

function getTheme(){

    if (
        receiverCelebration &&
        receiverCelebration.theme
    ) {

        const receiverTheme =
            themes.find(function(theme){

                return theme.name ===
                    receiverCelebration.theme;

            });

        if (receiverTheme) {

            return receiverTheme;

        }

    }

    return selectedTheme;

}