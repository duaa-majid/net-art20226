
// Select HTML elements

const heading = document.querySelector("#heading");
const description = document.querySelector("#description");
const details = document.querySelector("#details");
const button = document.querySelector("#myButton");
const label = document.querySelector("#label");
const footer = document.querySelector("#footer");

// Keep track of the current identity

let currentIdentity = 1;
let clickCount = 0;

// Identity transformation function

function changeIdentity() {

    clickCount++;

    // Move to the next identity

    currentIdentity++;

    // Return to the first identity after the third

    if (currentIdentity > 3) {
        currentIdentity = 1;
    }

    // Identity 1: The Perfect Image

    if (currentIdentity === 1) {

        heading.textContent = "The Perfect Image.";

        description.textContent =
            "Organized. Professional. Predictable. Everything is exactly where it should be.";

        details.innerHTML =
            "<p>STATUS: AVAILABLE</p>" +
            "<p>PERSONALITY: RESERVED</p>" +
            "<p>CREATIVITY: WITHIN LIMITS</p>";

        label.textContent = "PERSONAL PROFILE / 001";

        button.textContent = "Look Closer →";

        footer.textContent =
            "There is always more beneath the surface.";

        document.body.className = "identity-one";

    }

    // Identity 2: The Unfiltered Version

    else if (currentIdentity === 2) {

        heading.textContent = "The Unfiltered Version.";

        description.textContent =
            "Messy. Imaginative. Unpredictable. There is more to a person than what they choose to show the world.";

        details.innerHTML =
            "<p>STATUS: UNRESTRICTED</p>" +
            "<p>PERSONALITY: LOUD AND EXPRESSIVE</p>" +
            "<p>CREATIVITY: NO LIMITS</p>";

        label.textContent = "BEHIND THE SCENES / 002";

        button.textContent = "Look Deeper →";

        footer.textContent =
            "You are beginning to see what was hidden.";

        document.body.className = "identity-two";

    }

    // Identity 3: The Hidden Side

    else if (currentIdentity === 3) {

        heading.textContent = "What You Never See.";

        description.textContent =
            "Uncertain. Vulnerable. Still figuring things out. Not everything can be explained or understood by what someone chooses to reveal.";

        details.innerHTML =
            "<p>STATUS: STILL DISCOVERING</p>" +
            "<p>PERSONALITY: COMPLEX AND UNDEFINED</p>" +
            "<p>CREATIVITY: LIMITLESS POSSIBILITIES</p>";

        label.textContent = "BEYOND THE SURFACE / 003";

        button.textContent = "Start Again ↺";

        footer.textContent =
            "Every layer reveals something different.";

        document.body.className = "identity-three";

    }

    console.log("Current identity: " + currentIdentity);
    console.log("Total interactions: " + clickCount);

}

// Listen for button clicks

button.addEventListener("click", changeIdentity);