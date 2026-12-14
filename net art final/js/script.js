
// ==================================
// SELECT HTML ELEMENTS
// ==================================

const heading = document.querySelector("#heading");
const description = document.querySelector("#description");
const details = document.querySelector("#details");
const button = document.querySelector("#myButton");
const label = document.querySelector("#label");
const footer = document.querySelector("#footer");

const thoughtButton = document.querySelector("#thoughtButton");
const hiddenThought = document.querySelector("#hiddenThought");

const detailTitle = document.querySelector("#detailTitle");
const detailReveal = document.querySelector("#detailReveal");
const progress = document.querySelector("#progress");

const identityButtons = document.querySelectorAll(".identity-button");
const detailButtons = document.querySelectorAll(".detail-button");


// ==================================
// IDENTITY INFORMATION
// ==================================

const identities = {

    1: {
        heading: "The Perfect Image.",
        label: "PERSONAL PROFILE / 001",

        description:
            "Organized. Professional. Predictable. Everything is exactly where it should be.",

        details: [
            "STATUS: AVAILABLE",
            "PERSONALITY: RESERVED",
            "CREATIVITY: WITHIN LIMITS"
        ],

        thoughts:
            "Sometimes I wonder if being perfect means hiding the parts of myself that don't fit.",

        footer:
            "There is always more beneath the surface."
    },


    2: {
        heading: "The Unfiltered Version.",
        label: "BEHIND THE SCENES / 002",

        description:
            "Messy. Imaginative. Unpredictable. There is more to a person than what they choose to show the world.",

        details: [
            "STATUS: UNRESTRICTED",
            "PERSONALITY: LOUD AND EXPRESSIVE",
            "CREATIVITY: NO LIMITS"
        ],

        thoughts:
            "I don't always want to follow the rules. I want to create, experiment, make mistakes, and be myself.",

        footer:
            "You are beginning to see what was hidden."
    },


    3: {
        heading: "What You Never See.",
        label: "BEYOND THE SURFACE / 003",

        description:
            "Uncertain. Vulnerable. Still figuring things out. Not everything can be explained by what someone chooses to reveal.",

        details: [
            "STATUS: STILL DISCOVERING",
            "PERSONALITY: COMPLEX AND UNDEFINED",
            "CREATIVITY: LIMITLESS POSSIBILITIES"
        ],

        thoughts:
            "What if I am still figuring out who I am? Maybe I don't need to have everything figured out.",

        footer:
            "Every layer reveals something different."
    }

};


// ==================================
// CONNECTED PROFILE THOUGHTS
// ==================================

// Each detail has a different meaning
// depending on which identity is selected.

const detailMessages = {

    status: [
        "Everything appears to be under control. I make sure nothing looks out of place.",

        "I don't want to limit myself to what others expect. I want to be free to make my own choices.",

        "I am still learning where I belong. Maybe I don't need to have everything figured out."
    ],

    personality: [
        "I keep certain parts of myself quiet because I want to fit the expectations of others.",

        "I have a side that is expressive, creative, and impossible to contain. I don't want to hide it anymore.",

        "There are parts of me that even I am still discovering. Maybe personality isn't something that can be easily defined."
    ],

    creativity: [
        "I try to stay within the lines, even when I have more ideas. I worry about what people might think if I step outside them.",

        "I want to experiment without worrying about making mistakes. I want my creativity to have no limits.",

        "I am still discovering what creativity means to me. I don't need to have one style or follow one direction."
    ]

};


// ==================================
// TRACK USER INTERACTIONS
// ==================================

let currentIdentity = 1;

let exploredIdentities = [1];

let selectedDetail = null;

let thoughtIsVisible = false;


// ==================================
// CHANGE THE IDENTITY
// ==================================

function changeIdentity(number) {

    currentIdentity = number;

    const identity = identities[number];

    // Change the main text

    heading.textContent = identity.heading;

    label.textContent = identity.label;

    description.textContent = identity.description;

    footer.textContent = identity.footer;


    // Change the profile details

    const detailNames = ["status", "personality", "creativity"];

    details.querySelectorAll(".detail-button").forEach(function(btn, index) {

        btn.textContent = identity.details[index];

        btn.classList.remove("selected");

    });


    // Change the visual design

    document.body.className =
        "identity-" + ["one", "two", "three"][number - 1];


    // Update the selected identity button

    identityButtons.forEach(function(btn) {

        btn.classList.remove("active");

        if (Number(btn.dataset.identity) === number) {

            btn.classList.add("active");

        }

    });


    // Track explored identities

    if (!exploredIdentities.includes(number)) {

        exploredIdentities.push(number);

    }


    // Update progress

    progress.textContent =
        "IDENTITIES EXPLORED: " +
        exploredIdentities.length + " / 3";


    // Reset detail reveal

    selectedDetail = null;

    detailTitle.textContent = "BEHIND THE DETAIL";

    detailReveal.textContent =
        "Select a detail above to discover what lies underneath.";


    // Reset hidden thoughts

    hiddenThought.hidden = true;

    thoughtIsVisible = false;

    thoughtButton.textContent =
        "Reveal Hidden Thoughts ↓";


    // Change main button

    if (number === 1) {

        button.textContent = "Look Closer →";

    }

    else if (number === 2) {

        button.textContent = "Look Deeper →";

    }

    else {

        button.textContent = "Start Again ↺";

    }

}


// ==================================
// MAIN TRANSFORMATION BUTTON
// ==================================

button.addEventListener("click", function() {

    let nextIdentity = currentIdentity + 1;

    if (nextIdentity > 3) {

        nextIdentity = 1;

    }

    changeIdentity(nextIdentity);

});


// ==================================
// IDENTITY NAVIGATION
// ==================================

identityButtons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const selectedIdentity =
            Number(btn.dataset.identity);

        changeIdentity(selectedIdentity);

    });

});


// ==================================
// CLICKABLE PROFILE DETAILS
// ==================================

detailButtons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const detail = btn.dataset.detail;

        selectedDetail = detail;

        // Remove the selected style from other buttons

        detailButtons.forEach(function(otherButton) {

            otherButton.classList.remove("selected");

        });

        // Highlight the selected detail

        btn.classList.add("selected");


        // Display the connected thought

        const message =
            detailMessages[detail][currentIdentity - 1];


        // Update the revealed information

        detailTitle.textContent =
            "A CLOSER LOOK: " + detail.toUpperCase();

        detailReveal.textContent =
            '"' + message + '"';

    });

});


// ==================================
// REVEAL HIDDEN THOUGHTS
// ==================================

thoughtButton.addEventListener("click", function() {

    thoughtIsVisible = !thoughtIsVisible;

    if (thoughtIsVisible) {

        hiddenThought.textContent =
            '"' + identities[currentIdentity].thoughts + '"';

        hiddenThought.hidden = false;

        thoughtButton.textContent =
            "Hide Hidden Thoughts ↑";

    }

    else {

        hiddenThought.hidden = true;

        thoughtButton.textContent =
            "Reveal Hidden Thoughts ↓";

    }

});


// ==================================
// INITIAL PAGE
// ==================================

changeIdentity(1);